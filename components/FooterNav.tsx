import { Facebook, Instagram, LinkedinIcon, LucideTwitter, Send, XIcon } from "lucide-react";
import Link from "next/link";
import React from "react";

const Footer = () => {
    return (
        <footer className="m-10">
            <div className="text-center">
                <p className="mb-6">Quick Links</p>
                <div className="flex lg:w-80 mx-auto justify-between">
                    <p>
                        <Link href="/">Home</Link>
                    </p>
                    <p>
                        <Link href="https://lbdao.xyz/"> DAO </Link>
                    </p>
                    <p>
                        <Link href="https://academy.lbdao.xyz/">Academy</Link>{" "}
                    </p>
                    <p>
                        <Link href="https://events.lbdao.xyz/">Events</Link>
                    </p>
                </div>
            </div>
            <div className="lg:flex justify-between my-8">
                <img
                    className="w-10 my-4 lg:mx-0 lg:my-0 mx-auto"
                    src="/images/lbd3b.png"
                    alt=""
                />
                <div className="flex my-auto justify-between gap-6">
                    <Link className="bg-[#030303] text-white p-2" href={"https://web.facebook.com/profile.php?id=61575270601827"}>
                        <Facebook />
                    </Link>
                    <Link className="bg-[#030303] text-white p-2" href={"https://x.com/letsbuild_dao"}>
                        <LucideTwitter />
                    </Link>
                    <Link className="bg-[#030303] text-white p-2" href={"https://t.me/letsbuilddaocommunity"}>
                        <Send />
                    </Link>
                    <Link className="bg-[#030303] text-white p-2" href={"https://www.instagram.com/letsbuilddao/"}>
                        <Instagram />
                    </Link>
                    <Link
                        className="bg-[#030303] text-white p-2"
                        href={"https://www.linkedin.com/in/let-s-build-labs-208b52296/"}
                    >
                        <LinkedinIcon />
                    </Link>
                </div>
            </div>
            <div className="text-white bg-[#030303] rounded-sm mt-6 text-center p-4 text-sm">
                <p>
                    Copyright © {new Date().getFullYear()} LB Labs. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;