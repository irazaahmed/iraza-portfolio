"use client";

import dynamic from "next/dynamic";

/**
 * The AI chat widget is interactive only, so it loads on the client in its
 * own chunk instead of weighing down the first paint of the homepage.
 */
const ChatWidget = dynamic(() => import("./ChatWidget"), { ssr: false });

export default function LazyChatWidget() {
  return <ChatWidget />;
}
