export function getFontSizeCss(size_name: string): string {
    const fontSizeMapping: Record<string, string> = {
        h1_size: 'text-[48px] max-xs:text-[32px]',
        h2_size: 'text-[32px] max-xs:text-[24px]',
        h3_size: 'text-[24px] max-xs:text-[20px]',
        h4_size: 'text-[18px] max-xs:text-[16px]',
        h5_size: 'text-[14px] max-xs:text-[12px]',
        h6_size: 'text-[12px] max-xs:text-[10px]',
        p_size: 'text-[16px] max-xs:text-[14px]',
        subject: 'text-[18px] max-xs:text-[16px]',
        small_h1: 'text-[24px] max-xs:text-[20px]',
        li_size: "text-[16px] max-xs:text-[14px]",
    };

    // const fontSizeMapping: Record<string, string> = {
    //     h1_size: 'text-[48px] leading-[64px] max-xs:text-[32px] max-xs:leading-[42px]',
    //     h2_size: 'text-[32px] leading-[42px] max-xs:text-[24px] max-xs:leading-[32px]',
    //     h3_size: 'text-[24px] leading-[32px] max-xs:text-[20px] max-xs:leading-[26px]',
    //     h4_size: 'text-[18px] leading-[24px] max-xs:text-[16px] max-xs:leading-[24px]',
    //     h5_size: 'text-[14px] leading-[20px] max-xs:text-[12px] max-xs:leading-[22px]',
    //     h6_size: 'text-[12px] leading-[18px] max-xs:text-[10px] max-xs:leading-[20px]',
    //     p_size: 'text-[16px] leading-[26px] max-xs:text-[14px] max-xs:leading-[20px]',
    //     subject: 'text-[18px] leading-[28px] max-xs:text-[16px] max-xs:leading-[26px]',
    //     small_h1: 'text-[24px] leading-[32px] max-xs:text-[20px] max-xs:leading-[26px]',
    // };
    const mobileClass: string = fontSizeMapping[size_name] || '';
    return `${mobileClass}`;
}


export const appendClassToDynamicTag = (line: string) => {
    if (!line) {
        return line;
    }
    return line.replace(/<(\w+)([^>]*)>/g, (match: string, tag, attributes): string => {
        const classToAdd: string = tagClassMapForDynamicContent[tag];
        if (!classToAdd) return match;

        if (attributes.includes('class="')) {
            return match.replace(/class="([^"]*)"/, `class="$1 ${classToAdd}"`);
        } else {
            return `<${tag} class="${classToAdd}"${attributes}>`;
        }
    });
};

const tagClassMapForDynamicContent: { [tag: string]: string } = {
    h1: getFontSizeCss('h1_size'),
    h2: getFontSizeCss('h2_size'),
    h3: getFontSizeCss('h3_size'),
    h4: getFontSizeCss('h4_size'),
    h5: getFontSizeCss('h5_size'),
    h6: getFontSizeCss('h6_size'),
    p: getFontSizeCss('p_size'),
    li: getFontSizeCss("li_size"),
};
