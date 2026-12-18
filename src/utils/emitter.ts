import mitt,{ Emitter } from "mitt";

export type Events = {
  openCreditModal: void;
  openLoginModal: void;
  loginSuccess: void;
};

export const emitter: Emitter<Events> = mitt<Events>();

export default emitter;