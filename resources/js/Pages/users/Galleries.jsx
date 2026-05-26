import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { Plus, MoreHorizontal, Upload, ImageIcon } from "lucide-react";
import { galleryAlbums } from "@/data/admin";

export const Route = createFileRoute("/admin/galleries")({ component: GalleriesPage });

function GalleriesPage() {
  const [open, setOpen] = useState(false);
  return (
    <AdminLayout
      title="Galleries"
      subtitle="Albums of church moments and milestones."
      actions={
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild><Button className="gap-2"><Plus className="h-4 w-4" /> Create Album</Button></DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader><DialogTitle>Create Album</DialogTitle></DialogHeader>
            <div className="space-y-3">
              <div><Label>Gallery Title</Label><Input className="mt-1.5" /></div>
              <div><Label>Description</Label><Textarea rows={3} className="mt-1.5" /></div>
              <div>
                <Label>Cover Image</Label>
                <div className="mt-1.5 flex items-center justify-center border-2 border-dashed border-zinc-200 rounded-lg p-6 text-sm text-zinc-500">
                  <Upload className="h-4 w-4 mr-2" /> Upload cover
                </div>
              </div>
              <div>
                <Label>Images</Label>
                <div className="mt-1.5 flex items-center justify-center border-2 border-dashed border-zinc-200 rounded-lg p-8 text-sm text-zinc-500">
                  <ImageIcon className="h-5 w-5 mr-2" /> Drop multiple images here
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button onClick={() => setOpen(false)}>Create album</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      }
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {galleryAlbums.map((g) => (
          <Card key={g.id} className="overflow-hidden border-zinc-200 shadow-sm hover:shadow-md transition-shadow group">
            <div className="relative h-44 overflow-hidden">
              <img src={g.cover} alt={g.title} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-3 right-3 bg-black/60 backdrop-blur text-white text-xs px-2 py-1 rounded-full">
                {g.images} images
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-zinc-900">{g.title}</h3>
              <p className="text-sm text-zinc-500 mt-1 line-clamp-2">{g.description}</p>
              <div className="mt-4 flex items-center justify-between">
                <Button variant="outline" size="sm">Manage images</Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild><Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>Set cover image</DropdownMenuItem>
                    <DropdownMenuItem>Reorder images</DropdownMenuItem>
                    <DropdownMenuItem>Edit album</DropdownMenuItem>
                    <DropdownMenuItem className="text-red-600">Delete album</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </AdminLayout>
  );
}
