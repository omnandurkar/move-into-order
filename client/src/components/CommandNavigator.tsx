/**
 * Design reminder — Blueprint Carton Editorial:
 * The command navigator is the product’s fast, dark control surface. It should feel like a neatly labelled drawer:
 * crisp, keyboard-first, and instantly reversible—not a generic modal.
 */
import { useEffect, useState } from "react";
import { ArrowRight, CircleDot, Home, MapPin, PackageSearch, Sparkles } from "lucide-react";
import { useLocation } from "wouter";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";

type Destination = {
  label: string;
  detail: string;
  route: string;
  icon: typeof Home;
  group: "The move" | "The home";
};

const destinations: Destination[] = [
  { label: "Start planning", detail: "Rooms, tasks, and the daily move plan", route: "/planner", icon: CircleDot, group: "The move" },
  { label: "Move day", detail: "Handoff board and day-of route", route: "/move-day", icon: ArrowRight, group: "The move" },
  { label: "Make a label", detail: "Create a clear box label", route: "/labels", icon: PackageSearch, group: "The move" },
  { label: "First night", detail: "Arrival and unpack sequence", route: "/arrival", icon: Home, group: "The home" },
  { label: "Find a box", detail: "Search labelled moving inventory", route: "/find", icon: PackageSearch, group: "The home" },
  { label: "Settling rhythm", detail: "Small first-week home anchors", route: "/settle", icon: Sparkles, group: "The home" },
  { label: "Home signals", detail: "Learn key systems in the new house", route: "/signals", icon: MapPin, group: "The home" },
  { label: "Today board", detail: "One useful action for right now", route: "/now", icon: CircleDot, group: "The home" },
];

export function CommandNavigator() {
  const [open, setOpen] = useState(false);
  const [, navigate] = useLocation();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const inEditable = target?.closest("input, textarea, [contenteditable='true']");
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((current) => !current);
      }
      if (event.key === "/" && !inEditable) {
        event.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const move = (route: string) => {
    setOpen(false);
    navigate(route);
  };

  return (
    <>
      <button className="command-hint" onClick={() => setOpen(true)} aria-label="Open product navigation"><span>Go to</span><kbd>/</kbd></button>
      <CommandDialog open={open} onOpenChange={setOpen} title="Move Into Order navigation" description="Search Move Into Order routes" className="command-navigator" showCloseButton={false}>
        <div className="command-navigator-head"><span className="brand-mark" aria-hidden="true"><i /><b /></span><div><strong>Move Into Order</strong><span>Find the next useful place</span></div><CommandShortcut>ESC</CommandShortcut></div>
        <CommandInput placeholder="Search the move, home, or a place…" />
        <CommandList>
          <CommandEmpty>No matching place yet.</CommandEmpty>
          {(["The move", "The home"] as const).map((group) => <CommandGroup key={group} heading={group}>{destinations.filter((destination) => destination.group === group).map((destination) => { const Icon = destination.icon; return <CommandItem key={destination.route} value={`${destination.label} ${destination.detail}`} onSelect={() => move(destination.route)}><span className="command-destination-icon"><Icon size={16} /></span><span className="command-destination-copy"><strong>{destination.label}</strong><small>{destination.detail}</small></span><ArrowRight className="command-destination-arrow" size={15} /></CommandItem>; })}{group === "The move" && <CommandSeparator />}</CommandGroup>)}
        </CommandList>
        <div className="command-navigator-foot"><span>Keyboard-first navigation</span><span><kbd>⌘</kbd><kbd>K</kbd> or <kbd>/</kbd></span></div>
      </CommandDialog>
    </>
  );
}
