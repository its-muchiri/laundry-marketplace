'use client';

import { useState } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import { Input } from '@/components/ui/input';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { GlassCard } from '@/components/glass/glass-card';
import { ReededGlass } from '@/components/glass/reeded-glass';
import { GlowOrbs } from '@/components/glass/glow-orbs';
import { GlassNavbar } from '@/components/glass/glass-navbar';
import { CountUp } from '@/components/motion/count-up';
import { Reveal } from '@/components/motion/reveal';
import { Sheen } from '@/components/motion/sheen';
import { Stagger, StaggerItem } from '@/components/motion/stagger';
import { OrderTimeline } from '@/components/order/order-timeline';
import { Rating } from '@/components/order/rating';
import { brand } from '@/lib/brand';
import { cn } from '@/lib/utils';

const swatches: Array<[string, string]> = [
  ['background', 'bg-background'],
  ['surface', 'bg-surface'],
  ['surface-raised', 'bg-surface-raised'],
  ['foreground', 'bg-foreground'],
  ['foreground-muted', 'bg-foreground-muted'],
  ['primary', 'bg-primary'],
  ['primary-strong', 'bg-primary-strong'],
  ['primary-soft', 'bg-primary-soft'],
  ['navy', 'bg-navy'],
  ['navy-soft', 'bg-navy-soft'],
  ['accent', 'bg-accent'],
  ['success', 'bg-success'],
  ['warning', 'bg-warning'],
  ['error', 'bg-error'],
  ['border', 'bg-border'],
];

export default function DesignGalleryPage() {
  const [light, setLight] = useState(false);
  const [ribWidth, setRibWidth] = useState(3);
  const [blur, setBlur] = useState(18);
  const [tint, setTint] = useState<'none' | 'champagne' | 'sage' | 'midnight'>('none');
  const [intensity, setIntensity] = useState<'subtle' | 'full'>('full');

  const toggleTheme = () => {
    const next = !light;
    setLight(next);
    document.documentElement.classList.toggle('light', next);
  };

  return (
     <div className="min-h-screen bg-background text-label">
        <GlassNavbar />

        <main className="relative mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6">
              <GlowOrbs />

        <Reveal>
          <h1 className="text-4xl font-bold tracking-tight">Design system</h1>
          <p className="mt-2 max-w-2xl text-foreground-muted">
            Every token, primitive, glass component and motion helper in one
            place. Development only — not linked from navigation.
          </p>
        </Reveal>

        <section>
           <h2 className="mb-4 text-2xl font-bold tracking-tight">Colour tokens</h2>
           <div className="space-y-6">
               <div className="space-x-4">
                   <div className="space-y-2">
                       <p className="font-medium">Brand Layer (Identity):</p>
                       <div className="flex flex-wrap gap-2">
                         <div className="h-10 w-10 rounded-card bg-champagne" title="Champagne"></div>
                         <div className="h-10 w-10 rounded-card bg-sage" title="Sage"></div>
                         <div className="h-10 w-10 rounded-card bg-ink" title="Ink"></div>
                         <div className="h-10 w-10 rounded-card bg-midnight" title="Midnight"></div>
                         <div className="h-10 w-10 rounded-card bg-ivory" title="Ivory"></div>
                         <div className="h-10 w-10 rounded-card bg-bone" title="Bone"></div>
                       </div>
                     </div>
                     <div className="space-y-2">
                       <p className="font-medium">Usability Layer (Semantic):</p>
                       <div className="flex flex-wrap gap-2">
                         <div className="h-10 w-10 rounded-card bg-label" title="Label"></div>
                         <div className="h-10 w-10 rounded-card bg-label-secondary" title="Label Secondary"></div>
                         <div className="h-10 w-10 rounded-card bg-label-tertiary" title="Label Tertiary"></div>
                         <div className="h-10 w-10 rounded-card bg-separator" title="Separator"></div>
                         <div className="h-10 w-10 rounded-card bg-background" title="Background"></div>
                         <div className="h-10 w-10 rounded-card bg-groupedBackground" title="Grouped Background"></div>
                         <div className="h-10 w-10 rounded-card bg-accent" title="Accent"></div>
                         <div className="h-10 w-10 rounded-card bg-success" title="Success"></div>
                         <div className="h-10 w-10 rounded-card bg-warning" title="Warning"></div>
                         <div className="h-10 w-10 rounded-card bg-destructive" title="Destructive"></div>
                       </div>
                     </div>
               </div>
               <div className="space-x-4">
                   {/* Colour usage guidelines */}
                   <div className="space-y-2">
                       <p className="font-medium">Colour Usage Guidelines:</p>
                       <p className="text-sm text-label-secondary">
                         • Text contrast at least 4.5:1 (3:1 for large text and UI components)<br />
                         • Use semantic colour tokens for accessibility<br />
                         • One accent colour for interactive elements<br />
                         • Destructive actions use destructive colour and need confirmation<br />
                         • Do not use colour alone to convey meaning
                       </p>
                   </div>
               </div>
           </div>
       </section>

        <section>
           <h2 className="mb-4 text-2xl font-bold tracking-tight">Type scale</h2>
           <div className="space-y-6">
               <div className="space-x-4">
                   <div className="space-y-3">
                       <p className="text-large-title">Large Title — 36px</p>
                       <p className="text-title1">Title 1 — 32px</p>
                       <p className="text-title2">Title 2 — 28px</p>
                       <p className="text-title3">Title 3 — 24px</p>
                       <p className="text-headline">Headline — 21px</p>
                     </div>
                     <div className="space-y-3">
                       <p className="text-body">Body — 18px</p>
                       <p className="text-callout">Callout — 18px</p>
                       <p className="text-subheadline">Subheadline — 16px</p>
                       <p className="text-footnote">Footnote — 14px</p>
                       <p className="text-caption">Caption — 13px</p>
                     </div>
               </div>
               <div className="space-x-4">
                   {/* Type scale usage */}
                   <div className="space-y-2">
                       <p className="font-medium">Type Scale Usage:</p>
                       <p className="text-sm text-label-secondary">
                         • Use at most 2 font weights per screen region<br />
                         • Body text at least 16px, never below 11px<br />
                         • Line height around 1.4 to 1.6<br />
                         • Left-align body text, no long centered paragraphs<br />
                         • Line length 45 to 80 characters for optimal readability
                       </p>
                   </div>
               </div>
           </div>
       </section>

        <section>
           <h2 className="mb-4 text-2xl font-bold tracking-tight">Buttons</h2>
           <div className="space-y-6">
               <div className="space-x-3">
                   <Button>Default</Button>
                   <Button variant="secondary">Secondary</Button>
                   <Button variant="outline">Outline</Button>
                   <Button variant="ghost">Ghost</Button>
                   <Button variant="destructive">Destructive</Button>
               </div>
               <div className="space-x-3">
                   <Button size="sm">Small</Button>
                   <Button size="lg">Large</Button>
                   <Button iconOnly>
                     <Search className="h-5 w-5" />
                   </Button>
                   <Button asChild>
                     <a href="#" className="inline-flex items-center justify-center px-4 py-2">Link</a>
                   </Button>
               </div>
               <div className="space-x-3">
                   <Button disabled>Disabled</Button>
                   <Button variant="destructive" disabled>
                     Destructive Disabled
                   </Button>
               </div>
               <div className="space-x-3">
                   {/* Button states - we can't easily show pressed/focused in static demo, but we can describe */}
                   <div className="space-y-2">
                       <p className="font-medium">Button States:</p>
                       <p className="text-sm text-label-secondary">
                         • Default: Normal state<br />
                         • Hover: bg-primary-strong / bg-accent/20<br />
                         • Pressed: transform: translateY(1px)<br />
                         • Focused: ring-2 ring-ring-ring-offset-2<br />
                         • Disabled: opacity-50 pointer-events-none
                       </p>
                   </div>
               </div>
           </div>
       </section>

        <section>
           <h2 className="mb-4 text-2xl font-bold tracking-tight">Inputs and badges</h2>
           <div className="space-y-6">
               <div className="space-x-3">
                   <Input placeholder="Default input" className="max-w-xs" />
                   <Input placeholder="Email" type="email" className="max-w-xs" />
                   <Input placeholder="Password" type="password" className="max-w-xs" />
                   <Input placeholder="Phone" type="tel" className="max-w-xs" />
                   <Input placeholder="URL" type="url" className="max-w-xs" />
               </div>
               <div className="space-x-3">
                   <Input placeholder="Disabled" disabled className="max-w-xs" />
                   <Input placeholder="Read only" readOnly className="max-w-xs" />
                   <Input
                     className="max-w-xs"
                     defaultValue="Pre-filled value"
                   />
               </div>
               <div className="space-x-3">
                   {/* Input states */}
                   <div className="space-y-2">
                       <p className="font-medium">Input States:</p>
                       <p className="text-sm text-label-secondary">
                         • Default: Normal state<br />
                         • Focused: ring-2 ring-ring-ring-offset-2<br />
                         • Disabled: opacity-50 pointer-events-none<br />
                         • Read only: background-muted<br />
                         • Invalid: border-destructive (would be set via validation)
                       </p>
                   </div>
               </div>
               <div className="space-x-3">
                   <Badge>Default</Badge>
                   <Badge variant="secondary">Secondary</Badge>
                   <Badge variant="outline">Outline</Badge>
                   <Badge variant="soft">Soft</Badge>
                   <Badge variant="destructive">Destructive</Badge>
               </div>
               <div className="space-x-3">
                   {/* Badge variants */}
                   <div className="space-y-2">
                       <p className="font-medium">Badge Variants:</p>
                       <p className="text-sm text-label-secondary">
                         • Default: bg-primary text-primary-foreground<br />
                         • Secondary: bg-accent/20 text-accent<br />
                         • Destructive: bg-destructive text-destructive-foreground<br />
                         • Outline: border-separator text-label<br />
                         • Soft: bg-surface-raised text-label
                       </p>
                   </div>
               </div>
           </div>
       </section>

        <section>
           <h2 className="mb-4 text-2xl font-bold tracking-tight">Card</h2>
           <div className="space-y-6">
               <div className="space-x-4">
                   <Card className="w-64">
                     <CardHeader>
                       <CardTitle>Card title</CardTitle>
                       <CardDescription>Card description</CardDescription>
                     </CardHeader>
                     <CardContent>
                       <p className="text-sm text-label-secondary">
                         Card content with a soft shadow and 12px radius.
                       </p>
                     </CardContent>
                     <CardFooter>
                       <Button size="sm">Action</Button>
                     </CardFooter>
                   </Card>
                   
                   <Card className="w-64">
                     <CardHeader>
                       <CardTitle>Card with image</CardTitle>
                     </CardHeader>
                     <CardContent className="aspect-[4/3] bg-surface-raised" />
                   </Card>
               </div>
               <div className="space-x-4">
                   <Card className="w-64">
                     <CardHeader className="pb-2">
                       <CardTitle>Clickable Card</CardTitle>
                     </CardHeader>
                     <CardContent>
                       <p className="text-sm text-label-secondary">
                         This card responds to clicks.
                       </p>
                     </CardContent>
                   </Card>
                   
                   <Card className="w-64">
                     <CardHeader>
                       <CardTitle>Loading Card</CardTitle>
                     </CardHeader>
                     <CardContent className="h-32">
                       {/* Loading state would be shown here */}
                       <div className="flex h-full items-center justify-center text-label-secondary">
                         Loading...
                       </div>
                     </CardContent>
                   </Card>
               </div>
               <div className="space-x-4">
                   {/* Card states */}
                   <div className="space-y-2">
                       <p className="font-medium">Card States:</p>
                       <p className="text-sm text-label-secondary">
                         • Default: Normal state<br />
                         • Hover: shadow-lg (for interactive cards)<br />
                         • Pressed: transform: scale(98%)<br />
                         • Disabled: opacity-50 pointer-events-none<br />
                         • Loading: Show skeleton/spinner<br />
                         • Error: border-destructive
                       </p>
                   </div>
               </div>
           </div>
       </section>

        <section>
           <h2 className="mb-4 text-2xl font-bold tracking-tight">Overlays</h2>
           <div className="space-y-6">
               <div className="space-x-4">
                   <Dialog>
                     <DialogTrigger asChild>
                       <Button variant="outline">Dialog</Button>
                     </DialogTrigger>
                     <DialogContent>
                       <DialogHeader>
                         <DialogTitle>Dialog title</DialogTitle>
                         <DialogDescription>
                           A centred dialog with a blurred overlay.
                         </DialogDescription>
                       </DialogHeader>
                       <DialogFooter>
                         <Button variant="outline">Cancel</Button>
                         <Button>Confirm</Button>
                       </DialogFooter>
                     </DialogContent>
                   </Dialog>
                   
                   <Sheet>
                     <SheetTrigger asChild>
                       <Button variant="outline">Sheet (right)</Button>
                     </SheetTrigger>
                     <SheetContent side="right">
                       <SheetHeader>
                         <SheetTitle>Sheet title</SheetTitle>
                         <SheetDescription>
                           A side sheet that slides in from the right.
                         </SheetDescription>
                       </SheetHeader>
                       <SheetFooter>
                         <Button>Done</Button>
                       </SheetFooter>
                     </SheetContent>
                   </Sheet>
               </div>
               <div className="space-x-4">
                   <Dialog>
                     <DialogTrigger asChild>
                       <Button variant="outline">Confirmation Dialog</Button>
                     </DialogTrigger>
                     <DialogContent className="text-center">
                       <DialogTitle>Confirm action?</DialogTitle>
                       <DialogDescription>
                         This action cannot be undone.
                       </DialogDescription>
                       <DialogFooter>
                         <Button variant="outline">Cancel</Button>
                         <Button variant="destructive">Delete</Button>
                       </DialogFooter>
                     </DialogContent>
                   </Dialog>
                   
                   <Sheet>
                     <SheetTrigger asChild>
                       <Button variant="outline">Bottom Sheet</Button>
                     </SheetTrigger>
                     <SheetContent side="bottom">
                       <SheetHeader>
                         <SheetTitle>Sheet title</SheetTitle>
                         <SheetDescription>
                           A bottom sheet for mobile flows.
                         </SheetDescription>
                       </SheetHeader>
                       <SheetContent>
                         <p className="text-label-secondary">Sheet content goes here.</p>
                       </SheetContent>
                       <SheetFooter>
                         <Button>Close</Button>
                       </SheetFooter>
                     </SheetContent>
                   </Sheet>
               </div>
               <div className="space-x-4">
                   {/* Overlay states */}
                   <div className="space-y-2">
                       <p className="font-medium">Overlay States:</p>
                       <p className="text-sm text-label-secondary">
                         • Default: Closed<br />
                         • Opening: animate-fade-in<br />
                         • Open: Fully visible<br />
                         • Closing: animate-fade-out<br />
                         • Closed: Hidden
                       </p>
                   </div>
               </div>
           </div>
       </section>

        <section>
           <h2 className="mb-4 text-2xl font-bold tracking-tight">Tabs and accordion</h2>
           <div className="space-y-6">
               <div className="space-x-4">
                   <Tabs defaultValue="one" className="w-64">
                     <TabsList>
                       <TabsTrigger value="one">One</TabsTrigger>
                       <TabsTrigger value="two">Two</TabsTrigger>
                       <TabsTrigger value="three">Three</TabsTrigger>
                     </TabsList>
                     <TabsContent value="one">First panel content.</TabsContent>
                     <TabsContent value="two">Second panel content.</TabsContent>
                     <TabsContent value="three">Third panel content.</TabsContent>
                   </Tabs>
                   
                   <Tabs defaultValue="two" className="w-64">
                     <TabsList>
                       <TabsTrigger value="one">Tab 1 (Disabled)</TabsTrigger>
                       <TabsTrigger value="two">Tab 2 (Active)</TabsTrigger>
                       <TabsTrigger value="three">Tab 3</TabsTrigger>
                     </TabsList>
                     <TabsContent value="one">
                       <p className="text-label-secondary">This tab is disabled.</p>
                     </TabsContent>
                     <TabsContent value="two">
                       <p>This is the active tab.</p>
                     </TabsContent>
                     <TabsContent value="three">
                       <p>This is a regular tab.</p>
                     </TabsContent>
                   </Tabs>
               </div>
               <div className="space-x-4">
                   {/* Tabs states */}
                   <div className="space-y-2">
                       <p className="font-medium">Tab States:</p>
                       <p className="text-sm text-label-secondary">
                         • Default: Normal state<br />
                         • Hover: bg-surface-raised<br />
                         • Focused: ring-2 ring-ring-ring-offset-2<br />
                         • Active: bg-surface-raised text-label<br />
                         • Disabled: opacity-50 pointer-events-none
                       </p>
                   </div>
               </div>
               <div className="space-x-4">
                   <Accordion type="single" collapsible className="w-64">
                     <AccordionItem value="item-1">
                       <AccordionTrigger>Accordion section</AccordionTrigger>
                       <AccordionContent>
                         Accordion content with a smooth height animation.
                       </AccordionContent>
                     </AccordionItem>
                     <AccordionItem value="item-2">
                       <AccordionTrigger>Another section</AccordionTrigger>
                       <AccordionContent>
                         More content here.
                       </AccordionContent>
                     </AccordionItem>
                   </Accordion>
                   
                   {/* Accordion states */}
                   <div className="space-y-2">
                       <p className="font-medium">Accordion States:</p>
                       <p className="text-sm text-label-secondary">
                         • Default: Collapsed<br />
                         • Hover: text-label (on trigger)<br />
                         • Focused: ring-2 ring-ring-ring-offset-2 (on trigger)<br />
                         • Expanded: Content visible<br />
                         • Disabled: opacity-50 pointer-events-none (on trigger)
                       </p>
                   </div>
               </div>
           </div>
       </section>

        <section>
           <h2 className="mb-4 text-2xl font-bold tracking-tight">Tooltip</h2>
           <div className="space-y-6">
               <div className="space-x-4">
                   <TooltipProvider>
                     <Tooltip>
                       <TooltipTrigger asChild>
                         <Button variant="outline">Hover me</Button>
                       </TooltipTrigger>
                       <TooltipContent>Tooltip text</TooltipContent>
                     </Tooltip>
                     
                     <Tooltip>
                       <TooltipTrigger asChild>
                         <Button variant="outline">Hover me (right)</Button>
                       </TooltipTrigger>
                       <TooltipContent sideOffset={8}>
                         Tooltip with offset
                       </TooltipContent>
                     </Tooltip>
                     
                     <Tooltip>
                       <TooltipTrigger asChild>
                         <Button variant="outline">Hover me (dark)</Button>
                       </TooltipTrigger>
                       <TooltipContent>
                         Dark tooltip on light background
                       </TooltipContent>
                     </Tooltip>
                   </TooltipProvider>
                   </div>
                   <div className="space-x-4">
                       {/* Tooltip states */}
                       <div className="space-y-2">
                           <p className="font-medium">Tooltip States:</p>
                           <p className="text-sm text-label-secondary">
                             • Default: Hidden<br />
                             • Opening: animate-fade-in<br />
                             • Visible: Showing tooltip<br />
                             • Closing: animate-fade-out<br />
                             • Hidden: Removed from DOM
                           </p>
                       </div>
                   </div>
               </div>
           </section>

        <section className="relative">
           <h2 className="mb-4 text-2xl font-bold tracking-tight">Glass</h2>
           <div className="space-y-6">
               <div className="space-x-4">
                   <div className="relative overflow-hidden rounded-card-lg bg-gradient-to-br from-primary-soft via-surface to-navy p-8">
                     <GlowOrbs />
                     <div className="relative grid gap-4 md:grid-cols-2">
                       <GlassCard className="p-6">
                         <h3 className="font-semibold">GlassCard</h3>
                         <p className="mt-1 text-sm text-label-secondary">
                           Translucent panel with backdrop blur, a 1px semi-transparent
                           border and a faint top highlight.
                         </p>
                       </GlassCard>
                       <ReededGlass
                         rib={ribWidth}
                         blur={blur}
                         tint={tint}
                         intensity={intensity}
                         className="flex min-h-32 items-center p-6"
                       >
                         <div>
                           <h3 className="font-semibold">ReededGlass</h3>
                           <p className="mt-1 text-sm text-label-secondary">
                             Vertical ribs over a backdrop blur.
                           </p>
                         </div>
                       </ReededGlass>
                     </div>
                   </div>
                   <div className="mt-4 grid max-w-2xl gap-4 text-sm sm:grid-cols-2">
                     <label className="flex items-center justify-between gap-2">
                       Rib width (px)
                       <Input
                         type="number"
                         value={ribWidth}
                         min={1}
                         max={12}
                         onChange={(e) => setRibWidth(Number(e.target.value))}
                         className="h-8 w-24"
                       />
                     </label>
                     <label className="flex items-center justify-between gap-2">
                       Blur (px)
                       <Input
                         type="number"
                         value={blur}
                         min={0}
                         max={40}
                         onChange={(e) => setBlur(Number(e.target.value))}
                         className="h-8 w-24"
                       />
                     </label>
                     <label className="flex items-center justify-between gap-2">
                       Tint
                       <select
                         value={tint}
                         onChange={(e) => setTint(e.target.value as 'none' | 'champagne' | 'sage' | 'midnight')}
                         className="input-field h-8 w-24"
                       >
                         <option value="none">None</option>
                         <option value="champagne">Champagne</option>
                         <option value="sage">Sage</option>
                         <option value="midnight">Midnight</option>
                       </select>
                     </label>
                     <label className="flex items-center justify-between gap-2">
                       Intensity
                       <select
                         value={intensity}
                         onChange={(e) => setIntensity(e.target.value as 'subtle' | 'full')}
                         className="input-field h-8 w-24"
                       >
                         <option value="full">Full</option>
                         <option value="subtle">Subtle</option>
                       </select>
                     </label>
                   </div>
               </div>
               <div className="space-x-4">
                   {/* Glass usage guidelines */}
                   <div className="space-y-2">
                       <p className="font-medium">Glass Usage Guidelines:</p>
                       <p className="text-sm text-label-secondary">
                         • Glass should be used for navigation and floating controls<br />
                         • Never put body text directly on busy or low-contrast glass<br />
                         • Add a calm tinted plate behind text on glass for readability<br />
                         • Never stack glass on glass<br />
                         • Keep blur layers few (maximum 3 visible at once)
                       </p>
                   </div>
               </div>
           </div>
       </section>

        <section>
           <h2 className="mb-4 text-2xl font-bold tracking-tight">Spacing and radius</h2>
           <div className="space-y-6">
               <div className="space-x-4">
                   <div className="space-y-4">
                       <p className="font-medium">Spacing Scale (8px grid):</p>
                       <div className="flex flex-col space-y-1">
                         <span className="flex items-center space-x-3">
                           <div className="h-0.5 w-24 bg-separator" title="0px"></div>
                           <span className="text-xs text-label-secondary">0px</span>
                         </span>
                         <span className="flex items-center space-x-3">
                           <div className="h-0.5 w-24 bg-separator" title="4px"></div>
                           <span className="text-xs text-label-secondary">4px</span>
                         </span>
                         <span className="flex items-center space-x-3">
                           <div className="h-0.5 w-24 bg-separator" title="8px"></div>
                           <span className="text-xs text-label-secondary">8px (base unit)</span>
                         </span>
                         <span className="flex items-center space-x-3">
                           <div className="h-0.5 w-24 bg-separator" title="16px"></div>
                           <span className="text-xs text-label-secondary">16px (2 units)</span>
                         </span>
                         <span className="flex items-center space-x-3">
                           <div className="h-0.5 w-24 bg-separator" title="24px"></div>
                           <span className="text-xs text-label-secondary">24px (3 units)</span>
                         </span>
                         <span className="flex items-center space-x-3">
                           <div className="h-0.5 w-24 bg-separator" title="32px"></div>
                           <span className="text-xs text-label-secondary">32px (4 units)</span>
                         </span>
                         <span className="flex items-center space-x-3">
                           <div className="h-0.5 w-24 bg-separator" title="40px"></div>
                           <span className="text-xs text-label-secondary">40px (5 units)</span>
                         </span>
                         <span className="flex items-center space-x-3">
                           <div className="h-0.5 w-24 bg-separator" title="48px"></div>
                           <span className="text-xs text-label-secondary">48px (6 units)</span>
                         </span>
                         <span className="flex items-center space-x-3">
                           <div className="h-0.5 w-24 bg-separator" title="56px"></div>
                           <span className="text-xs text-label-secondary">56px (7 units)</span>
                         </span>
                         <span className="flex items-center space-x-3">
                           <div className="h-0.5 w-24 bg-separator" title="64px"></div>
                           <span className="text-xs text-label-secondary">64px (8 units)</span>
                         </span>
                       </div>
                     </div>
                     <div className="space-y-4">
                       <p className="font-medium">Border Radius:</p>
                       <div className="flex flex-col space-y-2">
                         <span className="flex items-center space-x-3">
                           <div className="h-10 w-10 rounded-card bg-surface-raised" title="4px (editorial)"></div>
                           <span className="text-xs text-label-secondary">4px (editorial)</span>
                         </span>
                         <span className="flex items-center space-x-3">
                           <div className="h-10 w-10 rounded-card bg-surface-raised" title="8px (input/button)"></div>
                           <span className="text-xs text-label-secondary">8px (input/button)</span>
                         </span>
                         <span className="flex items-center space-x-3">
                           <div className="h-10 w-10 rounded-card bg-surface-raised" title="12px (card)"></div>
                           <span className="text-xs text-label-secondary">12px (card)</span>
                         </span>
                         <span className="flex items-center space-x-3">
                           <div className="h-10 w-10 rounded-card bg-surface-raised" title="24px (glass)"></div>
                           <span className="text-xs text-label-secondary">24px (glass)</span>
                         </span>
                       </div>
                     </div>
                   </div>
                   <div className="space-x-4">
                       {/* Spacing and radius usage guidelines */}
                       <div className="space-y-2">
                           <p className="font-medium">Spacing and Radius Usage Guidelines:</p>
                           <p className="text-sm text-label-secondary">
                             • Minimum 44x44px tap targets (44px height for all buttons, inputs, toggles, tabs, list rows)<br />
                             • At least 8px between targets<br />
                             • Consistent 8px spacing grid (4px for fine details)<br />
                             • Respect safe areas on phones: env(safe-area-inset-*)<br />
                             • Use concentric corner radii (inner radius equals outer radius minus padding)
                           </p>
                       </div>
                   </div>
               </div>
           </div>
       </section>

        <section>
            <h2 className="mb-4 text-2xl font-bold tracking-tight">Motion</h2>
           <div className="space-y-6">
               <div className="space-x-4">
                   <Reveal>
                     <Card className="p-6">
                       <h3 className="font-semibold">Reveal</h3>
                       <p className="mt-1 text-sm text-label-secondary">
                         Fade and slide in on scroll, once.
                       </p>
                     </Card>
                   </Reveal>
                   
                   <Card className="p-6 relative overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
                     <Sheen variant="cursor" className="absolute inset-0" />
                     <div className="relative z-10">
                       <h3 className="font-semibold">Sheen (cursor)</h3>
                       <p className="mt-1 text-sm text-label-secondary">
                         Move cursor over this card for a light sweep.
                       </p>
                     </div>
                   </Card>
                   
                   <Card className="p-6">
                     <h3 className="font-semibold">CountUp</h3>
                     <p className="mt-1 text-sm text-label-secondary">
                       <CountUp to={128} suffix=" orders" /> counted up on view.
                     </p>
                   </Card>
               </div>
               <div className="space-x-4">
                   <Stagger className="mt-4 grid gap-4 md:grid-cols-4">
                     {[1, 2, 3, 4].map((i) => (
                       <StaggerItem key={i}>
                         <Card className="p-4 text-center font-medium">
                           Stagger {i}
                         </Card>
                       </StaggerItem>
                     ))}
                   </Stagger>
                   
                   {/* Motion states */}
                   <div className="space-y-2">
                       <p className="font-medium">Motion States:</p>
                       <p className="text-sm text-label-secondary">
                         • Default: At rest<br />
                         • Animating: In transition<br />
                         • Completed: Animation finished<br />
                         • Interrupted: Animation stopped mid-transition<br />
                         • Reduced motion: Disabled or simplified
                       </p>
                   </div>
               </div>
           </div>
       </section>

        <section>
           <h2 className="mb-4 text-2xl font-bold tracking-tight">
             Order components
           </h2>
           <div className="space-y-6">
               <div className="space-x-4">
                   <Card className="p-6">
                     <h3 className="font-semibold mb-4">OrderTimeline</h3>
                     <OrderTimeline
                       currentStage={2}
                       timestamps={['Today, 9:12 AM', 'Today, 9:48 AM', null, null, null]}
                     />
                   </Card>
                   
                   <Card className="p-6">
                     <h3 className="font-semibold mb-4">Rating</h3>
                     <Rating onSubmit={() => {}} />
                   </Card>
               </div>
               <div className="space-x-4">
                   <Card className="p-6">
                     <h3 className="font-semibold mb-4">OrderTimeline States</h3>
                     <p className="text-label-secondary">
                       The OrderTimeline shows different states based on the currentStage prop:
                     </p>
                     <div className="space-y-2">
                         <p className="text-sm">
                           • Stage 0: Booked<br />
                           • Stage 1: Picked up<br />
                           • Stage 2: Cleaning<br />
                           • Stage 3: On the way<br />
                           • Stage 4: Delivered
                         </p>
                     </div>
                   </Card>
                   
                   <Card className="p-6">
                     <h3 className="font-semibold mb-4">Rating States</h3>
                     <div className="space-y-2">
                       <p className="text-sm text-label-secondary">
                         • Default: No rating selected<br />
                         • Hover: Stars highlight on hover<br />
                         • Selected: Stars filled to rating<br />
                         • Read only: Cannot change rating<br />
                         • Error: Invalid submission (would show error)
                       </p>
                     </div>
                   </Card>
               </div>
           </div>
       </section>

         <footer className="pb-12 text-center text-sm text-label-secondary">
           {brand.copyright()}
         </footer>
      </main>
    </div>
  );
}
