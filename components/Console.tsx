"use client";

import * as React from "react";

import type { Terminal as ITerminal } from "@xterm/xterm";
import { Terminal } from "@xterm/xterm";
import { FitAddon } from "@xterm/addon-fit";
import { SearchAddon } from "@xterm/addon-search";
import { WebglAddon } from "@xterm/addon-webgl";

import "@xterm/xterm/css/xterm.css";

import { cleanupCode } from "./../app/encodeUtil";
import Toolbar from "./Toolbar";

const Console = ({ output }: { output?: string }) => {
  const nodeRef = React.useRef<HTMLDivElement | null>(null);
  const terminalRef = React.useRef<ITerminal | null>(null);
  const searchAddonRef = React.useRef<SearchAddon | null>(null);

  const setupConsole = React.useCallback(
    (node: HTMLDivElement | null) => {
      if (!node) {
        if (nodeRef.current) {
          // We need to cleanup
          terminalRef.current?.dispose();

          terminalRef.current = null;
          searchAddonRef.current = null;
          nodeRef.current = null;
        }

        return;
      }

      nodeRef.current = node;

      const terminal = new Terminal({
        allowProposedApi: true,
        scrollback: 100_000,
        minimumContrastRatio: 1,
        theme: {
          selectionBackground: "#FFFF54",
          selectionForeground: "#000",
        },
      });

      const fitAddon = new FitAddon();
      const searchAddon = new SearchAddon();

      terminal.loadAddon(fitAddon);
      terminal.loadAddon(searchAddon);

      if (nodeRef.current) {
        terminal.open(nodeRef.current);
        // Keep the DOM renderer on touch devices and when WebGL is unavailable.
        if (window.matchMedia("(pointer: fine)").matches) {
          const webglAddon = new WebglAddon();
          webglAddon.onContextLoss(() => webglAddon.dispose());
          try {
            terminal.loadAddon(webglAddon);
          } catch {
            webglAddon.dispose();
          }
        }
      }

      fitAddon.fit();
      terminalRef.current = terminal;
      searchAddonRef.current = searchAddon;

      if (output) {
        const prepOutput = cleanupCode(output);

        terminalRef.current?.write(prepOutput);
      }
    },
    [output],
  );

  return (
    <div className="h-full relative">
      <div className="h-full overflow-auto" ref={setupConsole} />
      <div className="absolute right-0 bottom-0 sm:bottom-auto sm:top-0 z-10 max-w-[calc(100%-1.5rem)] rounded-md bg-white/10 backdrop-blur-md p-2 m-3">
        <Toolbar
          onSearch={(searchTerm) => {
            searchAddonRef.current?.findNext(searchTerm);
          }}
          onScrollToBottom={() => {
            terminalRef.current?.scrollToBottom();
            searchAddonRef.current?.clearDecorations();
          }}
          onScrollToBug={() => {
            searchAddonRef.current?.findNext(
              "\u200B.*(failed|error|exit code [1-9][0-9]*)",
              {
                regex: true,
                decorations: {
                  activeMatchBackground: "#FFFF54",
                  matchOverviewRuler: "#FFFF54",
                  activeMatchColorOverviewRuler: "#FFFF54",
                },
              },
            );
          }}
          onScrollToTop={() => {
            searchAddonRef.current?.clearDecorations();
            terminalRef.current?.scrollToTop();
          }}
        />
      </div>
    </div>
  );
};

export default Console;
