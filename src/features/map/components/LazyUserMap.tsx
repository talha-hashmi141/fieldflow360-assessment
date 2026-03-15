"use client";

import dynamic from "next/dynamic";

const LazyUserMap = dynamic(() => import("./UserMap"), { ssr: false });

export default LazyUserMap;
