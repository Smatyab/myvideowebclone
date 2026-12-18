import { ITemplateData } from "@/interface/commonType";

export interface ICtaBase {
  title?: string;
  desc?: string;
  name?: string;
  info?: string;
  image?: ICtaImage;
  button?: ICtaButton;
  stepsection?: IStepSection[];
  images?: ICtaButton[];
  imgposition?: string;
  titleposition?: string;
  bgimage?: ICtaImage;
  buttons?: ICtaButton[];
  stepposition?: string;
  bg?: IBg;
  data?: ITemplateData[];
  virtualType?: string;
  slug?: string;
}

export interface IBg extends ICtaImage {
  color?: string;
  value: string;
}

export interface IStepSection extends ICtaBase {
  image: ICtaImage;
  btn?: ICtaButton;
}

export interface ICtaButton extends ICtaImage {
  link: string;
  name?: string;
  rel: number;
  target: number;
}

export interface ICtaImage {
  alt: string;
  src: string;
  height: number;
  width: number;
}
