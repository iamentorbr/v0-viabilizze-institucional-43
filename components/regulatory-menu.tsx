"use client"

import Link from "next/link"
import { ChevronDown } from "lucide-react"
import { services } from "@/lib/services-data"
import { regulatoryAreas, regulatoryBase, regulatoryHref } from "@/lib/regulatory-data"
import {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuSub, DropdownMenuSubTrigger, DropdownMenuSubContent, DropdownMenuPortal,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"

const linkClass = "block rounded-md px-3 py-2 text-sm hover:bg-muted hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
const summaryClass = "flex cursor-pointer list-none items-center justify-between rounded-md px-3 py-2 text-sm font-semibold hover:bg-muted [&::-webkit-details-marker]:hidden"

export function DesktopServicesMenu() {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary rounded-sm">
        Serviços <ChevronDown className="size-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" sideOffset={16} collisionPadding={12} className="w-64 p-2">
        <DropdownMenuItem asChild className="font-semibold cursor-pointer py-2.5">
          <Link href="/#servicos">Todos os serviços</Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        {services.map(service => service.slug === "assessoria-regulatoria" ? (
          <DropdownMenuSub key={service.slug}>
            <DropdownMenuSubTrigger className="font-semibold py-2.5">Assessoria Regulatória</DropdownMenuSubTrigger>
            <DropdownMenuPortal>
              <DropdownMenuSubContent className="w-56 p-2" collisionPadding={12}>
                <DropdownMenuItem asChild className="cursor-pointer font-semibold py-2">
                  <Link href={regulatoryBase}>Visão geral</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                {regulatoryAreas.map(area => (
                  <DropdownMenuSub key={area.slug}>
                    <DropdownMenuSubTrigger className="py-2.5">{area.label}</DropdownMenuSubTrigger>
                    <DropdownMenuPortal>
                      <DropdownMenuSubContent collisionPadding={12} className="w-72 p-2 max-h-[calc(100dvh-2rem)] overflow-y-auto">
                        <DropdownMenuItem asChild className="cursor-pointer font-semibold py-2">
                          <Link href={regulatoryHref(area.slug)}>Conheça {area.label}</Link>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        {area.services.map(item => (
                          <DropdownMenuItem key={item.id} asChild className="cursor-pointer py-2 whitespace-normal">
                            <Link href={regulatoryHref(area.slug, item.id)}>{item.title}</Link>
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuSubContent>
                    </DropdownMenuPortal>
                  </DropdownMenuSub>
                ))}
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>
        ) : (
          <DropdownMenuItem key={service.slug} asChild className="cursor-pointer py-2.5 whitespace-normal">
            <Link href={"/servicos/" + service.slug}>{service.slug === "co-packer" ? "Co-Packer" : (service.menuTitle ?? service.title)}</Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function MobileServicesMenu({ onNavigate }: { onNavigate: () => void }) {
  return (
    <details className="group/services">
      <summary className="flex cursor-pointer list-none items-center justify-between text-base font-medium text-muted-foreground hover:text-foreground [&::-webkit-details-marker]:hidden">
        Serviços <ChevronDown className="size-4 group-open/services:rotate-180" />
      </summary>
      <div className="mt-2 border-l border-border pl-2 space-y-1">
        <Link href="/#servicos" className={linkClass + " font-semibold"} onClick={onNavigate}>Todos os serviços</Link>
        {services.map(service => service.slug === "assessoria-regulatoria" ? (
          <details key={service.slug} className="group/reg">
            <summary className={summaryClass}>Assessoria Regulatória <ChevronDown className="size-4 shrink-0 group-open/reg:rotate-180" /></summary>
            <div className="ml-3 border-l border-border pl-2">
              <Link href={regulatoryBase} className={linkClass} onClick={onNavigate}>Visão geral</Link>
              {regulatoryAreas.map(area => (
                <details key={area.slug} className="group/area">
                  <summary className={summaryClass}>{area.label}<ChevronDown className="size-4 shrink-0 group-open/area:rotate-180" /></summary>
                  <div className="ml-3 border-l border-border pl-2">
                    <Link href={regulatoryHref(area.slug)} className={linkClass + " font-semibold"} onClick={onNavigate}>Conheça {area.label}</Link>
                    {area.services.map(item => (
                      <Link key={item.id} href={regulatoryHref(area.slug, item.id)} className={linkClass} onClick={onNavigate}>{item.title}</Link>
                    ))}
                  </div>
                </details>
              ))}
            </div>
          </details>
        ) : (
          <Link key={service.slug} href={"/servicos/" + service.slug} className={linkClass} onClick={onNavigate}>{service.slug === "co-packer" ? "Co-Packer" : (service.menuTitle ?? service.title)}</Link>
        ))}
      </div>
    </details>
  )
}
