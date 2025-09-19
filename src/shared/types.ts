import { JSX } from "react";

export enum SelectedPage{
  Home="home",
  Benefits="benefits",
  ContactUs="contactus",
  Ourclasses="ourclasses"
}

export interface BenefitType{
  icon:JSX.Element;
  title:string;
  description:string;
}

export interface ClassType{
  name:string;
  description?:string;
  image:string;
}

