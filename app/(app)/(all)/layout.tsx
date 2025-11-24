import { AppShell, AppShellHeader, AppShellMain } from "@mantine/core";
import { ReactNode } from "react";
import { Hero } from "../_components/Hero";

export default function Layout({ children }: { children: ReactNode }) {
    return (
    <>
        <AppShell>
            <AppShellHeader>
                <Hero />
            </AppShellHeader>
            <AppShellMain>
                {children}
            </AppShellMain>
        </AppShell>
    </>
    );
}
