"use client";
import { usePathname } from "next/navigation";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
export function Header(){return usePathname() === "/" ? null : <SiteHeader/>;}
export function Footer(){return usePathname() === "/" ? null : <SiteFooter/>;}
