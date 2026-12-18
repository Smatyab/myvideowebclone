"use client";
import { Box, Typography } from "@/components/ui-elements";
import { PlanDetails } from "@/components/plans/PlanDetails";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { setOpenLogin } from "@/redux/reducer/actionDataReducer";
import { IDuration, INewPlan, INewPlanResponse } from "@/interface/iPricePlan";
import { useState } from "react";
import DurationToggle from "@/components/plans/DurationToggle";
import PlanCheckoutModal from "@/components/plans/PlanCheckoutModal";
import { IPromoCode } from "@/interface/iOrder";

export interface IPlanStateProps {
    plans: INewPlan[];
    durations: IDuration[];
    selectedDuration: number | undefined;
    currency: string;
    contact_no?: string | null;
    promoCode?: string;
    promoData?: IPromoCode;
    prefilledName?: string;
    prefilledEmail?: string;
}

export default function PlanBox({ isLoggedIn, data }: { isLoggedIn: boolean, data: INewPlanResponse }) {

    const dispatch = useDispatch();
    const router = useRouter();
    const [openModal, setOpenModal] = useState<boolean>(false);
    const [selectedPlan, setSelectedPlan] = useState<INewPlan | null>(null);

    const [state, setState] = useState<IPlanStateProps>({
        plans: data.plans,
        durations: data.duration,
        selectedDuration: data.duration.find((d) => d.is_annual === 0)?.id,
        currency: data.ipData.cur,
        contact_no: data.contact_no,
    });

    const handleOpenModal = (plan: INewPlan) => {
        if (plan.is_free_type) {
            router.push("/");
            return;
        }
        setSelectedPlan(plan);
        setOpenModal(true);
    };

    const filteredPlans = state.plans.filter(
        (plan) =>
            plan.is_free_type ||
            plan.sub_plan?.some(
                (sp) => sp.duration_id === state.selectedDuration
            )
    );

    return (
        <>
            <Box className="h-87.5 bg_linear max-lg:px-5 max-sm:h-auto max-sm:pb-21.25">
                <Box className="flex flex-col items-center pt-5 gap-1">
                    <Typography textSize="text-[38px] max-xs:text-[24px]" className="font-bold  text-white text-center" variant="h1">
                        Super Simple Pricing
                    </Typography>
                    <Box className="flex flex-col items-center gap-5">
                        <Typography className="font-medium  text-white text-center">
                            To enjoy all the features of Crafty Art with create design faster
                        </Typography>
                        <DurationToggle
                            durations={state.durations.filter(d =>
                                state.plans.some(plan => plan.sub_plan?.some(sp => sp.duration_id === d.id))
                            )}
                            selectedDuration={state.selectedDuration!}
                            onDurationChange={(id) => setState(prev => ({ ...prev, selectedDuration: id }))}
                            color="text-white"
                        />
                    </Box>
                </Box>
            </Box>

            <Box className="max-w-390 m-auto w-full pb-7.5 -mt-42.5 max-sm:-mt-20 mx-auto flex flex-wrap justify-center px-5 max-sm:gap-0 gap-7.5 overflow-auto">
                {filteredPlans.map((plan, id) => {
                    const sub = plan.sub_plan?.find(
                        (sp) => sp.duration_id === state.selectedDuration
                    );

                    return (
                        <PlanDetails
                            key={id}
                            details={sub && sub.details}
                            plan={plan}
                            onGetStarted={(): void => {
                                if (isLoggedIn) {
                                    handleOpenModal(plan);
                                } else {
                                    dispatch(setOpenLogin(true));
                                }
                            }}
                        />
                    );
                })}
            </Box>

            {selectedPlan && state.selectedDuration &&
                <PlanCheckoutModal
                    open={openModal}
                    onClose={() => setOpenModal(false)}
                    plans={selectedPlan}
                    state={state}
                />
            }

        </>
    );
}
