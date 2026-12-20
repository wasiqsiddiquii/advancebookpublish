import {
  Activity, AlignLeft, Atom, Award, BadgeCheck, Barcode, BookCopy, BookOpen, BookUp, Brush, Castle, ClipboardCheck,
  CloudMoon, Compass, Eye, Feather, FileText, Gem, GitCompare, Globe, Handshake, Headphones, Heart, Layers, Library,
  ListChecks, Map, Megaphone, Mic, Palette, PenLine, Receipt, RefreshCcw, Rocket, ScanSearch, ScrollText, Search,
  Shield, ShieldCheck, Shuffle, Skull, Sparkles, SpellCheck, Star, Sword, Target, TrendingUp, Type, UserCheck, Users,
  Wand2, Zap, Lightbulb, Trophy, Clock, MessageCircle, type LucideIcon,
} from "lucide-react";

export const ICONS: Record<string, LucideIcon> = {
  Activity, AlignLeft, Atom, Award, BadgeCheck, Barcode, BookCopy, BookOpen, BookUp, Brush, Castle, ClipboardCheck,
  CloudMoon, Compass, Eye, Feather, FileText, Gem, GitCompare, Globe, Handshake, Headphones, Heart, Layers, Library,
  ListChecks, Map, Megaphone, Mic, Palette, PenLine, Receipt, RefreshCcw, Rocket, ScanSearch, ScrollText, Search,
  Shield, ShieldCheck, Shuffle, Skull, Sparkles, SpellCheck, Star, Sword, Target, TrendingUp, Type, UserCheck, Users,
  Wand2, Zap, Lightbulb, Trophy, Clock, MessageCircle,
};

export const ICON_NAMES = Object.keys(ICONS).sort();

export default function Icon({ name, className, strokeWidth = 1.7 }: { name?: string; className?: string; strokeWidth?: number }) {
  const C = (name && ICONS[name]) || Sparkles;
  return <C className={className} strokeWidth={strokeWidth} />;
}
