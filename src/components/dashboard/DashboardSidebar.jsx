

import { getUserSession } from "@/lib/core/session";
import { LayoutSideContentLeft, Bell, Briefcase, Envelope, Gear, House, Magnifier, Person, Bookmark, FileText, CreditCard, Folders } from "@gravity-ui/icons";
import { Button, Drawer } from "@heroui/react";
import Link from "next/link";



export async  function DashboardSidebar() {

    const user = await getUserSession();
   
    const recruiterNavLink = [
        { icon: House, href: "/dashboard/recruiter", label: "Home" },
        { icon: Magnifier, href: "/dashboard/recruiter/jobs", label: "Jobs" },
        { icon: Bell, href: "/dashboard/recruiter/jobs/new", label: "Post A Job" },
        { icon: Briefcase, href: "/dashboard/recruiter/company", label: "Company Profile" },
        { icon: Person, href: "/dashboard/seeker/profile", label: "Profile" },
        { icon: Gear, href: "/dashboard/seeker/profile", label: "Settings" },
    ];

    const seekerNavLink = [
        { icon: House, href: "/dashboard/seeker", label: "Dashboard" },
        { icon: Magnifier, href: "/jobs", label: "Browse Jobs" },
        { icon: FileText, href: "/dashboard/seeker/applications", label: "Applications" },
        { icon: Person, href: "/dashboard/seeker/profile", label: "Profile" },
    ];
    const adminNavLink = [
        { icon: House, href: "/dashboard/admin", label: "Dashboard" },
        { icon: Person, href: "/dashboard/admin/users", label: "Users" },
        { icon: Folders, href: "/dashboard/admin/companies", label: "Companies" },
    ];

    const navLinkMap = {
        seeker: seekerNavLink,
        recruiter: recruiterNavLink,
        admin: adminNavLink,
    };

    const navItems = navLinkMap[user?.role || 'seeker'];

    const Navcontent = <nav className="flex flex-col gap-1">
        {navItems.map((item) => (
            <Link
                href={item.href}
                key={item.href}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-default"
                type="button"
            >
                <item.icon className="size-5 text-muted" />
                {item.label}
            </Link>
        ))}
    </nav>

    return (


        <>
            <aside className="hidden lg:flex flex-col gap-4 w-64 p-4 bg-default shrink-0">
                {Navcontent}
            </aside>

            <Drawer >
                <Button className="lg:hidden" variant="secondary">
                    <LayoutSideContentLeft className="size-5" />
                    Sidebar
                </Button>
                <Drawer.Backdrop>
                    <Drawer.Content placement="left">
                        <Drawer.Dialog>
                            <Drawer.CloseTrigger />
                            <Drawer.Header>
                                <Drawer.Heading>Navigation</Drawer.Heading>
                            </Drawer.Header>
                            <Drawer.Body>
                                {Navcontent}
                            </Drawer.Body>
                        </Drawer.Dialog>
                    </Drawer.Content>
                </Drawer.Backdrop>
            </Drawer>
        </>
    );
}