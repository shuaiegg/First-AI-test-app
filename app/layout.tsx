import type { Metadata } from "next";
import React from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "SpotiStats AI",
  description: "An AI-powered dashboard that uses Gemini with Google Search to retrieve and visualize detailed Spotify statistics, audio features, and insights for any song.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-spotify-dark text-white antialiased">
        {children}
      </body>
    </html>
  );
}