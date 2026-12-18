import type { NextApiRequest, NextApiResponse } from 'next';
import { flattenEditableText } from '@/utils/editableText';
import JSZip from 'jszip';
import fs from 'fs';
import path from 'path';
import fetch from 'node-fetch';
import crypto from 'crypto';

function hashUrl(url: string) {
    return crypto.createHash('md5').update(url).digest('hex');
}

// Apply editable text to Lottie JSON
function applyEditableText(animationJson: any, editableText: any[]) {
    function walk(obj: any) {
        if (!obj || typeof obj !== "object") return;

        // Lottie text layer (type 5)
        if (obj.ty === 5 && obj.t?.d?.k) {
            obj.t.d.k.forEach((item: any) => {
                const key = item.s.t;
                const match = editableText.find((e) => e.key === key);
                if (match) {
                    // Update text
                    item.s.t = match.value;

                    // Update font (remove extension for Lottie)
                    item.s.f = match.font_family.replace(/\.(ttf|otf)$/, "");

                    // Optional: force color red (RGB normalized)
                    // item.s.fc = [1, 0, 0];
                }
            });
        }

        // Recursively traverse object
        Object.values(obj).forEach(walk);
    }

    walk(animationJson);
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    try {
        if (req.method !== 'POST') {
            return res.status(405).json({ error: 'Method not allowed' });
        }

        const { zipUrl, editable_text } = req.body;
        if (!zipUrl) {
            return res.status(400).json({ error: 'zipUrl required' });
        }

        const animationId = `animation_${hashUrl(zipUrl)}`;
        const outputFolder = path.join(process.cwd(), 'public', animationId);

        // 🔹 Extract only once
        if (!fs.existsSync(outputFolder)) {
            const response = await fetch(zipUrl);
            if (!response.ok) throw new Error('Failed to download ZIP');

            const zip = await JSZip.loadAsync(
                Buffer.from(await response.arrayBuffer())
            );

            for (const [relativePath, file] of Object.entries(zip.files)) {
                const fullPath = path.join(outputFolder, relativePath);
                if (file.dir) {
                    fs.mkdirSync(fullPath, { recursive: true });
                } else {
                    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
                    fs.writeFileSync(fullPath, await file.async('nodebuffer'));
                }
            }
        }

        function findDataJson(folder: string): string | null {
            const entries = fs.readdirSync(folder, { withFileTypes: true });
            for (const entry of entries) {
                const fullPath = path.join(folder, entry.name);
                if (entry.isDirectory()) {
                    const nested = findDataJson(fullPath);
                    if (nested) return nested;
                } else if (entry.name.toLowerCase() === "data.json") {
                    return fullPath;
                }
            }
            return null;
        }

        const dataJsonPath = findDataJson(outputFolder);
        if (!dataJsonPath) throw new Error("data.json not found in ZIP");

        // 4️⃣ Read and parse JSON
        const animationJson = JSON.parse(fs.readFileSync(dataJsonPath, "utf-8"));

        // 5️⃣ Apply editable_text updates
        const flatEditableText = flattenEditableText(editable_text);
        if (flatEditableText.length > 0) {
            applyEditableText(animationJson, flatEditableText);
        }

        // 🔹 Locate data.json dynamically
        // const allFiles = fs.readdirSync(outputFolder, { recursive: true }) as string[];
        // const dataJsonRelative = allFiles.find(f =>
        //     f.toLowerCase().endsWith('data.json')
        // );

        // if (!dataJsonRelative) {
        //     throw new Error('data.json not found in ZIP');
        // }

        // const dataJsonPath = path.join(outputFolder, dataJsonRelative);
        // const animationJson = JSON.parse(
        //     fs.readFileSync(dataJsonPath, 'utf-8')
        // );

        // 🔹 Fix image paths dynamically
        if (animationJson.assets) {
            animationJson.assets.forEach((a: any) => {
                if (a.p) {
                    const baseDir = path.relative(outputFolder, path.dirname(dataJsonPath));
                    a.u = `/${animationId}/${baseDir}/${a.u || ''}`;
                }
            });
        }

        // 🔹 Fix font paths
        if (animationJson.fonts?.list) {
            animationJson.fonts.list.forEach((f: any) => {
                if (f.fPath) {
                    const baseDir = path.relative(outputFolder, path.dirname(dataJsonPath));
                    f.fPath = `/${animationId}/${baseDir}/${f.fPath}`;
                }
            });
        }
        // applyEditableText(animationJson, template.editable_text);
        return res.status(200).json(animationJson);
    } catch (err: any) {
        // console.error(err);
        return res.status(500).json({ error: err.message });
    }
}



























// import type { NextApiRequest, NextApiResponse } from 'next';
// import JSZip from 'jszip';
// import fs from 'fs';
// import path from 'path';
// import fetch from 'node-fetch';
// import crypto from 'crypto';

// // simple MD5 hash of URL
// function hashUrl(url: string) {
//     return crypto.createHash('md5').update(url).digest('hex');
// }

// export default async function handler(req: NextApiRequest, res: NextApiResponse) {
//     try {
//         if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

//         const { zipUrl } = req.body;
//         if (!zipUrl) return res.status(400).json({ error: 'No ZIP URL provided' });

//         // 1️⃣ Hash the URL to get unique folder
//         const animationId = `animation_${hashUrl(zipUrl)}`;
//         const outputFolder = path.join(process.cwd(), 'public', animationId);

//         // 2️⃣ Only extract if folder doesn't exist yet
//         if (!fs.existsSync(outputFolder)) {
//             // Download ZIP
//             const response = await fetch(zipUrl);
//             if (!response.ok) throw new Error('Failed to download ZIP');
//             const zipBuffer = Buffer.from(await response.arrayBuffer());

//             // Load ZIP
//             const zip = await JSZip.loadAsync(zipBuffer);
//             fs.mkdirSync(outputFolder, { recursive: true });

//             const fileMap: Record<string, string> = {};
//             for (const [relativePath, file] of Object.entries(zip.files)) {
//                 const fullPath = path.join(outputFolder, relativePath);
//                 if (file.dir) {
//                     fs.mkdirSync(fullPath, { recursive: true });
//                 } else {
//                     const content = await file.async('nodebuffer');
//                     fs.mkdirSync(path.dirname(fullPath), { recursive: true });
//                     fs.writeFileSync(fullPath, content);

//                     const lowerPath = relativePath.toLowerCase();
//                     if (lowerPath.endsWith('data.json')) fileMap['dataJson'] = path.join('/', animationId, relativePath);
//                     else if (lowerPath.match(/\.(png|jpg|jpeg|gif)$/)) fileMap['images'] = fileMap['images'] || path.join('/', animationId, path.dirname(relativePath));
//                     else if (lowerPath.match(/\.(ttf|otf|woff)$/)) fileMap['fonts'] = fileMap['fonts'] || path.join('/', animationId, path.dirname(relativePath));
//                     else if (lowerPath.match(/\.(mp3|mp4)$/)) fileMap['media'] = fileMap['media'] || path.join('/', animationId, relativePath);
//                 }
//             }

//             if (!fileMap['dataJson']) throw new Error('data.json not found in ZIP');

//             // Save fileMap for future reference
//             fs.writeFileSync(path.join(outputFolder, 'fileMap.json'), JSON.stringify(fileMap));

//             return res.status(200).json({ ...fileMap, animationId });
//         }

//         // 3️⃣ Folder exists → reuse previous extraction
//         // const fileMapPath = path.join(outputFolder, 'fileMap.json');
//         // if (!fs.existsSync(fileMapPath)) throw new Error('Existing folder missing fileMap.json');

//         // const fileMap = JSON.parse(fs.readFileSync(fileMapPath, 'utf-8'));
//         // console.log("fileMap", fileMap)
//         // res.status(200).json({ ...fileMap, animationId });


//         // after extraction or reuse
//         const fileMapPath = path.join(outputFolder, 'fileMap.json');
//         const fileMap = JSON.parse(fs.readFileSync(fileMapPath, 'utf-8'));

//         const dataJsonFsPath = path.join(
//             process.cwd(),
//             'public',
//             fileMap.dataJson.replace('/', '')
//         );

//         const animationJson = JSON.parse(
//             fs.readFileSync(dataJsonFsPath, 'utf-8')
//         );

//         res.status(200).json({
//             animationJson,
//             images: fileMap.images || null,
//             fonts: fileMap.fonts || null,
//             media: fileMap.media || null,
//         });


//     } catch (err: any) {
//         console.error(err);
//         res.status(500).json({ error: err.message });
//     }
//     // try {
//     //     if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

//     //     const { zipUrl } = req.body;
//     //     if (!zipUrl) return res.status(400).json({ error: 'No ZIP URL provided' });

//     //     // 1️⃣ Download ZIP
//     //     const response = await fetch(zipUrl);
//     //     if (!response.ok) throw new Error('Failed to download ZIP');
//     //     const zipBuffer = Buffer.from(await response.arrayBuffer());

//     //     // 2️⃣ Load ZIP
//     //     const zip = await JSZip.loadAsync(zipBuffer);

//     //     // 3️⃣ Create unique folder for this animation
//     //     const animationId = `animation_${Date.now()}`;
//     //     const outputFolder = path.join(process.cwd(), 'public', animationId);

//     //     if (fs.existsSync(outputFolder)) {
//     //         fs.rmSync(outputFolder, { recursive: true, force: true });
//     //     }

//     //     fs.mkdirSync(outputFolder, { recursive: true });

//     //     // 4️⃣ Extract all files
//     //     const fileMap: Record<string, string> = {}; // map file type => path
//     //     for (const [relativePath, file] of Object.entries(zip.files)) {
//     //         const fullPath = path.join(outputFolder, relativePath);
//     //         if (file.dir) {
//     //             fs.mkdirSync(fullPath, { recursive: true });
//     //         } else {
//     //             const content = await file.async('nodebuffer');
//     //             fs.mkdirSync(path.dirname(fullPath), { recursive: true });
//     //             fs.writeFileSync(fullPath, content);

//     //             // Detect data.json, images, fonts, audio/video
//     //             const lowerPath = relativePath.toLowerCase();
//     //             if (lowerPath.endsWith('data.json')) fileMap['dataJson'] = path.join('/', animationId, relativePath);
//     //             else if (lowerPath.match(/\.(png|jpg|jpeg|gif)$/)) {
//     //                 fileMap['images'] = fileMap['images'] || path.join('/', animationId, path.dirname(relativePath));
//     //             } else if (lowerPath.match(/\.(ttf|otf|woff)$/)) {
//     //                 fileMap['fonts'] = fileMap['fonts'] || path.join('/', animationId, path.dirname(relativePath));
//     //             } else if (lowerPath.match(/\.(mp3|mp4)$/)) {
//     //                 fileMap['media'] = fileMap['media'] || path.join('/', animationId, relativePath);
//     //             }
//     //         }
//     //     }

//     //     if (!fileMap['dataJson']) throw new Error('data.json not found in ZIP');

//     //     res.status(200).json({ ...fileMap, animationId });
//     // } catch (err: any) {
//     //     console.error(err);
//     //     res.status(500).json({ error: err.message });
//     // }
// }




// // import type { NextApiRequest, NextApiResponse } from 'next';
// // import JSZip from 'jszip';
// // import fs from 'fs';
// // import path from 'path';
// // import fetch from 'node-fetch';

// // export default async function handler(req: NextApiRequest, res: NextApiResponse) {
// //     try {
// //         if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

// //         const { zipUrl } = req.body;
// //         if (!zipUrl) return res.status(400).json({ error: 'No ZIP URL provided' });

// //         // 1️⃣ Download ZIP
// //         const response = await fetch(zipUrl);
// //         if (!response.ok) throw new Error('Failed to download ZIP');
// //         const zipBuffer = Buffer.from(await response.arrayBuffer());

// //         // 2️⃣ Load ZIP
// //         const zip = await JSZip.loadAsync(zipBuffer);

// //         // 3️⃣ Create unique folder for this animation
// //         const animationId = `animation_${Date.now()}`;
// //         const outputFolder = path.join(process.cwd(), 'public', animationId);

// //         // 4️⃣ Extract all files
// //         for (const [relativePath, file] of Object.entries(zip.files)) {
// //             const fullPath = path.join(outputFolder, relativePath);
// //             if (file.dir) fs.mkdirSync(fullPath, { recursive: true });
// //             else {
// //                 const content = await file.async('nodebuffer');
// //                 fs.mkdirSync(path.dirname(fullPath), { recursive: true });
// //                 fs.writeFileSync(fullPath, content);
// //             }
// //         }

// //         // 5️⃣ Return public path to data.json
// //         const dataJsonPath = `/${animationId}/Json/data.json`;

// //         res.status(200).json({ dataJsonPath, animationId });
// //     } catch (err: any) {
// //         console.error(err);
// //         res.status(500).json({ error: err.message });
// //     }
// // }

// //////////////////////////////////////////////////////////////////////////


// // import type { NextApiRequest, NextApiResponse } from 'next';
// // import JSZip from 'jszip';
// // import fs from 'fs';
// // import path from 'path';

// // export default async function handler(req: NextApiRequest, res: NextApiResponse) {
// //     try {
// //         const zipPath = path.join(process.cwd(), 'public', 'animation.zip');
// //         const outputFolder = path.join(process.cwd(), 'public', 'animation');

// //         // Only extract if folder doesn't exist
// //         if (!fs.existsSync(outputFolder)) {
// //             const zipData = fs.readFileSync(zipPath);
// //             const zip = await JSZip.loadAsync(zipData);

// //             for (const [relativePath, file] of Object.entries(zip.files)) {
// //                 const fullPath = path.join(outputFolder, relativePath);

// //                 if (file.dir) fs.mkdirSync(fullPath, { recursive: true });
// //                 else {
// //                     const content = await file.async('nodebuffer');
// //                     fs.mkdirSync(path.dirname(fullPath), { recursive: true });
// //                     fs.writeFileSync(fullPath, content);
// //                 }
// //             }
// //             console.log('animation.zip extracted to public/animation');
// //         }

// //         res.status(200).json({ message: 'ZIP extracted successfully', folder: '/animation' });
// //     } catch (err: any) {
// //         console.error(err);
// //         res.status(500).json({ error: err.message });
// //     }
// // }

// ////////////////////////////////////////////////////////////////////////////////


// // import type { NextApiRequest, NextApiResponse } from 'next';
// // import JSZip from 'jszip';
// // import fetch from 'node-fetch'; // Node fetch for server-side

// // export const config = {
// //     api: {
// //         bodyParser: true, // small JSON body
// //     },
// // };

// // export default async function handler(req: NextApiRequest, res: NextApiResponse) {
// //     try {
// //         if (req.method !== 'POST') {
// //             return res.status(405).json({ error: 'Method not allowed' });
// //         }

// //         const { zipUrl } = req.body;
// //         if (!zipUrl) return res.status(400).json({ error: 'No ZIP URL provided' });

// //         // 1️⃣ Fetch the ZIP from URL
// //         const response = await fetch(zipUrl);
// //         if (!response.ok) throw new Error('Failed to fetch ZIP from URL');

// //         const zipBuffer = await response.arrayBuffer();
// //         const zip = await JSZip.loadAsync(zipBuffer);

// //         // 2️⃣ Get the Json folder
// //         const jsonFolder = zip.folder('Json');
// //         if (!jsonFolder) throw new Error('Json folder not found in ZIP');

// //         // 3️⃣ Extract data.json
// //         const dataFile = jsonFolder.file('data.json');
// //         if (!dataFile) throw new Error('data.json not found in Json folder');

// //         const dataString = await dataFile.async('string');
// //         const animationJson = JSON.parse(dataString);

// //         // 4️⃣ Patch images in animation JSON
// //         const imagesFolder = jsonFolder.folder('images');
// //         if (imagesFolder && animationJson.assets) {
// //             for (const [fileName, file] of Object.entries(imagesFolder.files)) {
// //                 if (fileName && !file.dir) {
// //                     const base64 = await file.async('base64');
// //                     const asset = animationJson.assets.find((a: any) => a.p === fileName);
// //                     if (asset) {
// //                         asset.p = `data:image/png;base64,${base64}`;
// //                         asset.u = "";
// //                     }
// //                 }
// //             }
// //         }

// //         // Loop over fonts folder
// //         const fontsFolder = jsonFolder.folder('fonts');
// //         if (fontsFolder) {
// //             for (const [fileName, file] of Object.entries(fontsFolder.files)) {
// //                 if (!file.dir) {
// //                     const base64 = await file.async('base64');
// //                     const fontFamily = fileName.split('.')[0]; // example: AstonScriptBold-Bold
// //                     const ext = fileName.split('.').pop();
// //                     const mime = ext === 'ttf' ? 'font/ttf' : 'font/otf';
// //                     const css = `
// //         @font-face {
// //           font-family: '${fontFamily}';
// //           src: url(data:${mime};base64,${base64}) format('${ext}');
// //         }
// //       `;
// //                     animationJson.fonts.list.forEach((f: any) => {
// //                         if (f.fName === fontFamily) f.fPath = ""; // optional
// //                     });
// //                     // Inject style in head dynamically
// //                     globalThis.document?.head.appendChild(
// //                         Object.assign(document.createElement('style'), { textContent: css })
// //                     );
// //                 }
// //             }
// //         }


// //         // Optional: fonts and audio can be served separately if needed
// //         // const fontsFolder = jsonFolder.folder('fonts');
// //         // const audioFile = jsonFolder.file('audio.mp3');

// //         res.status(200).json({ animationData: animationJson });
// //     } catch (err: any) {
// //         console.error(err);
// //         res.status(500).json({ error: err.message });
// //     }
// // }


// //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// // // pages/api/lottie.ts
// // import type { NextApiRequest, NextApiResponse } from "next";
// // import JSZip from "jszip";

// // export default async function handler(
// //     req: NextApiRequest,
// //     res: NextApiResponse
// // ) {
// //     try {
// //         const { zip_url } = req.query;

// //         if (!zip_url || typeof zip_url !== "string") {
// //             return res.status(400).json({ error: "zip_url is required" });
// //         }

// //         const response = await fetch(zip_url);
// //         if (!response.ok) {
// //             return res.status(400).json({
// //                 error: `Failed to fetch ZIP: ${response.status}`,
// //             });
// //         }

// //         const buffer = await response.arrayBuffer();
// //         const zip = await JSZip.loadAsync(buffer);

// //         const jsonFileName = Object.keys(zip.files).find((name) =>
// //             name.endsWith(".json")
// //         );

// //         if (!jsonFileName) {
// //             return res.status(400).json({ error: "No JSON found in ZIP" });
// //         }

// //         const jsonText = await zip.files[jsonFileName].async("string");
// //         const animationJson = JSON.parse(jsonText);

// //         res.status(200).json({ animation: animationJson });
// //     } catch (err: any) {
// //         console.error("API ERROR:", err);
// //         res.status(500).json({ error: err.message });
// //     }
// // }











// // // // // pages/api/lottie.ts
// // // // import type { NextApiRequest, NextApiResponse } from "next";
// // // // import JSZip from "jszip";
// // // // import fs from "fs";
// // // // import path from "path";

// // // // // Use fetch from node or global in Next.js 13+
// // // // import fetch from "node-fetch";

// // // // type Data = {
// // // //     animationUrl?: string;
// // // //     error?: string;
// // // // };

// // // // export default async function handler(
// // // //     req: NextApiRequest,
// // // //     res: NextApiResponse<Data>
// // // // ) {
// // // //     try {
// // // //         const { zip_url } = req.query;

// // // //         if (!zip_url || typeof zip_url !== "string") {
// // // //             return res.status(400).json({ error: "zip_url is required" });
// // // //         }

// // // //         // 1. Fetch ZIP file
// // // //         const response = await fetch(zip_url);
// // // //         console.log("response", response)
// // // //         if (!response.ok) throw new Error("Failed to fetch ZIP file");

// // // //         const buffer = await response.arrayBuffer();
// // // //         const zip = await JSZip.loadAsync(buffer);

// // // //         // 2. Create /public/lottie folder
// // // //         const publicDir = path.join(process.cwd(), "public", "lottie");
// // // //         if (!fs.existsSync(publicDir)) fs.mkdirSync(publicDir, { recursive: true });

// // // //         // 3. Extract all files from ZIP
// // // //         const fileNames = Object.keys(zip.files);
// // // //         for (const fileName of fileNames) {
// // // //             const file = zip.files[fileName];
// // // //             if (!file.dir) {
// // // //                 const content = await file.async("nodebuffer");
// // // //                 const filePath = path.join(publicDir, fileName);
// // // //                 const dir = path.dirname(filePath);
// // // //                 if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
// // // //                 fs.writeFileSync(filePath, content);
// // // //             }
// // // //         }

// // // //         // 4. Find animation JSON
// // // //         const jsonFile = fileNames.find((name) => name.endsWith(".json"));
// // // //         if (!jsonFile) throw new Error("No animation JSON found in ZIP");

// // // //         res.status(200).json({ animationUrl: `/lottie/${jsonFile}` });
// // // //     } catch (error: any) {
// // // //         console.error(error);
// // // //         res.status(500).json({ error: error.message });
// // // //     }
// // // // }

// // // // pages/api/lottie.ts
// // // import type { NextApiRequest, NextApiResponse } from "next";
// // // import JSZip from "jszip";
// // // import fetch from "node-fetch";

// // // type Data = {
// // //     animation?: any;
// // //     error?: string;
// // // };

// // // export default async function handler(
// // //     req: NextApiRequest,
// // //     res: NextApiResponse<Data>
// // // ) {
// // //     try {
// // //         const { zip_url } = req.query;

// // //         if (!zip_url || typeof zip_url !== "string") {
// // //             return res.status(400).json({ error: "zip_url is required" });
// // //         }

// // //         // 1. Fetch ZIP
// // //         const response = await fetch(zip_url);
// // //         if (!response.ok) {
// // //             throw new Error("Failed to fetch ZIP file");
// // //         }

// // //         const buffer = await response.arrayBuffer();
// // //         const zip = await JSZip.loadAsync(buffer);

// // //         // 2. Find animation JSON
// // //         const jsonFileName = Object.keys(zip.files).find(
// // //             (name) => name.endsWith(".json")
// // //         );

// // //         if (!jsonFileName) {
// // //             throw new Error("No animation JSON found in ZIP");
// // //         }

// // //         // 3. Read JSON content
// // //         const jsonText = await zip.files[jsonFileName].async("string");
// // //         const animationJson = JSON.parse(jsonText);

// // //         // 4. Return JSON content
// // //         res.status(200).json({ animation: animationJson });
// // //     } catch (error: any) {
// // //         console.error(error);
// // //         res.status(500).json({ error: error.message });
// // //     }
// // // }