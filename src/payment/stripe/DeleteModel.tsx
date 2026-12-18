import React from "react";
import {PmProps} from "@/payment/stripe/utils/stripe-interface";


interface DeleteModelProps {
    state: { isDelete: boolean, pmObj: PmProps | undefined, pmIndex: number },
    setState: React.Dispatch<React.SetStateAction<{ isDelete: boolean, pmObj: PmProps | undefined, pmIndex: number }>>
    deletePm: () => void
}

export default function DeleteModel(props: DeleteModelProps) {
    return (
        <div style={{display: `${props.state.isDelete ? 'block' : 'none'}`}}>
            <div
                className="background_blur"
                style={{display: "flex"}}/>
            <div
                className={`report_dialog `}
                style={{
                    padding: "10px 10px",
                    display: "block",
                    minWidth: "356px"
                }}>

                <div>
                    <h2 className="text-[20px] font-medium">Delete</h2>
                    <p className="text-[#ABB2C7] text-[16px] pb-[10px]">
                        Are you sure you want to delete?
                    </p>

                    <div className="flex justify-end gap-[15px] pt-[10px]">
                        <button className={`g_button`}
                                onClick={() => {
                                    props.setState({isDelete: false, pmObj: undefined, pmIndex: -1});
                                }}>
                            Close
                        </button>

                        <button
                            className={`n_button`}
                            onClick={() => {
                                props.deletePm();
                            }}>
                            Delete
                        </button>

                    </div>
                </div>
            </div>
        </div>
    );
};
