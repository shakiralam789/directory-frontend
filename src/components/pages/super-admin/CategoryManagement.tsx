"use client";
import { useState, useCallback, useRef } from "react";
import {
  ChevronRight,
  ChevronDown,
  Plus,
  MoreHorizontal,
  GripVertical,
  Pencil,
  Trash2,
  Archive,
  Eye,
  FolderTree,
  Tag,
  Layers,
  Search,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { categoryTree, verticals, type CategoryNode } from "@/lib/super-admin-mock-data";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

// ── Helpers ────────────────────────────────────────────
const statusStyles: Record<CategoryNode["status"], string> = {
  active: "bg-success/10 text-success border-success/20",
  draft: "bg-warning/10 text-warning border-warning/20",
  archived: "bg-muted text-muted-foreground border-border",
};

const flattenTree = (nodes: CategoryNode[]): CategoryNode[] =>
  nodes.flatMap((n) => [n, ...flattenTree(n.children)]);

const countAll = (nodes: CategoryNode[]): number =>
  nodes.reduce((sum, n) => sum + 1 + countAll(n.children), 0);

// ── Tree Node Component ────────────────────────────────
interface TreeNodeProps {
  node: CategoryNode;
  depth: number;
  expanded: Set<string>;
  toggleExpand: (id: string) => void;
  onEdit: (node: CategoryNode) => void;
  onAddChild: (parent: CategoryNode) => void;
  onDelete: (node: CategoryNode) => void;
  onViewOverlay: (node: CategoryNode) => void;
  dragId: string | null;
  onDragStart: (id: string) => void;
  onDragOver: (e: React.DragEvent, id: string) => void;
  onDrop: (targetId: string) => void;
  onDragEnd: () => void;
  dropTarget: string | null;
  searchQuery: string;
}

const TreeNode = ({
  node,
  depth,
  expanded,
  toggleExpand,
  onEdit,
  onAddChild,
  onDelete,
  onViewOverlay,
  dragId,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
  dropTarget,
  searchQuery,
}: TreeNodeProps) => {
  const hasChildren = node.children.length > 0;
  const isExpanded = expanded.has(node.id);
  const isDragging = dragId === node.id;
  const isDropTarget = dropTarget === node.id;

  const matchesSearch =
    searchQuery &&
    node.name.toLowerCase().includes(searchQuery.toLowerCase());

  return (
    <>
      <div
        draggable
        onDragStart={(e) => {
          e.stopPropagation();
          onDragStart(node.id);
        }}
        onDragOver={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onDragOver(e, node.id);
        }}
        onDrop={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onDrop(node.id);
        }}
        onDragEnd={onDragEnd}
        className={cn(
          "group flex items-center gap-1 rounded-md border px-2 py-1.5 transition-all",
          isDragging && "opacity-40",
          isDropTarget && "border-primary bg-primary/5",
          !isDragging && !isDropTarget && "border-transparent hover:border-border hover:bg-muted/50",
          matchesSearch && "ring-1 ring-primary/30 bg-primary/[0.03]"
        )}
        style={{ paddingLeft: `${depth * 20 + 8}px` }}
      >
        {/* Drag handle */}
        <GripVertical className="h-3 w-3 text-muted-foreground/40 shrink-0 cursor-grab active:cursor-grabbing" />

        {/* Expand/collapse */}
        <button
          onClick={() => hasChildren && toggleExpand(node.id)}
          className={cn(
            "flex h-5 w-5 shrink-0 items-center justify-center rounded",
            hasChildren
              ? "hover:bg-muted cursor-pointer"
              : "cursor-default"
          )}
        >
          {hasChildren ? (
            isExpanded ? (
              <ChevronDown className="h-3 w-3 text-muted-foreground" />
            ) : (
              <ChevronRight className="h-3 w-3 text-muted-foreground" />
            )
          ) : (
            <span className="h-3 w-3" />
          )}
        </button>

        {/* Icon */}
        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-muted">
          {hasChildren ? (
            <FolderTree className="h-3 w-3 text-muted-foreground" />
          ) : (
            <Tag className="h-3 w-3 text-muted-foreground" />
          )}
        </div>

        {/* Name & slug */}
        <div className="min-w-0 flex-1 ml-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium truncate">{node.name}</span>
            <span className="text-[10px] text-muted-foreground font-mono truncate hidden group-hover:inline">
              /{node.slug}
            </span>
          </div>
        </div>

        {/* Provider count */}
        <span className="text-[10px] text-muted-foreground font-mono shrink-0 mr-1">
          {node.providerCount > 0 ? node.providerCount.toLocaleString() : "—"}
        </span>

        {/* Status */}
        <Badge
          variant="outline"
          className={`text-[9px] px-1.5 shrink-0 ${statusStyles[node.status]}`}
        >
          {node.status}
        </Badge>

        {/* Vertical badges */}
        <div className="hidden group-hover:flex gap-1 shrink-0">
          {node.verticals.slice(0, 2).map((v) => (
            <span
              key={v}
              className="rounded bg-primary/5 px-1.5 py-0.5 text-[9px] text-primary"
            >
              {v}
            </span>
          ))}
          {node.verticals.length > 2 && (
            <span className="text-[9px] text-muted-foreground">
              +{node.verticals.length - 2}
            </span>
          )}
        </div>

        {/* Metadata count */}
        {node.metadata.length > 0 && (
          <span className="text-[9px] text-muted-foreground shrink-0">
            {node.metadata.length} fields
          </span>
        )}

        {/* Actions */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <MoreHorizontal className="h-3 w-3" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-44">
            <DropdownMenuItem className="text-xs" onClick={() => onEdit(node)}>
              <Pencil className="h-3 w-3 mr-2" /> Edit Category
            </DropdownMenuItem>
            <DropdownMenuItem
              className="text-xs"
              onClick={() => onAddChild(node)}
            >
              <Plus className="h-3 w-3 mr-2" /> Add Subcategory
            </DropdownMenuItem>
            <DropdownMenuItem
              className="text-xs"
              onClick={() => onViewOverlay(node)}
            >
              <Layers className="h-3 w-3 mr-2" /> Vertical Overlays
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-xs">
              <Archive className="h-3 w-3 mr-2" /> Archive
            </DropdownMenuItem>
            <DropdownMenuItem
              className="text-xs text-destructive"
              onClick={() => onDelete(node)}
            >
              <Trash2 className="h-3 w-3 mr-2" /> Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Children */}
      {hasChildren && isExpanded && (
        <div>
          {node.children.map((child) => (
            <TreeNode
              key={child.id}
              node={child}
              depth={depth + 1}
              expanded={expanded}
              toggleExpand={toggleExpand}
              onEdit={onEdit}
              onAddChild={onAddChild}
              onDelete={onDelete}
              onViewOverlay={onViewOverlay}
              dragId={dragId}
              onDragStart={onDragStart}
              onDragOver={onDragOver}
              onDrop={onDrop}
              onDragEnd={onDragEnd}
              dropTarget={dropTarget}
              searchQuery={searchQuery}
            />
          ))}
        </div>
      )}
    </>
  );
};

// ── Main Component ─────────────────────────────────────
const CategoryManagement = () => {
  const { toast } = useToast();
  const [tree, setTree] = useState<CategoryNode[]>(categoryTree);
  const [expanded, setExpanded] = useState<Set<string>>(
    new Set(categoryTree.map((c) => c.id))
  );
  const [search, setSearch] = useState("");

  // Drag state
  const [dragId, setDragId] = useState<string | null>(null);
  const [dropTarget, setDropTarget] = useState<string | null>(null);

  // Dialog states
  const [editNode, setEditNode] = useState<CategoryNode | null>(null);
  const [addParent, setAddParent] = useState<CategoryNode | null>(null);
  const [deleteNode, setDeleteNode] = useState<CategoryNode | null>(null);
  const [overlayNode, setOverlayNode] = useState<CategoryNode | null>(null);
  const [createRootOpen, setCreateRootOpen] = useState(false);

  // Form state for create/edit
  const [formName, setFormName] = useState("");
  const [formSlug, setFormSlug] = useState("");
  const [formStatus, setFormStatus] = useState<CategoryNode["status"]>("active");
  const [formVerticals, setFormVerticals] = useState<string[]>([]);

  // Overlay editing state
  const [overlayVerticals, setOverlayVerticals] = useState<string[]>([]);

  const toggleExpand = useCallback((id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const expandAll = () => {
    const all = flattenTree(tree).map((n) => n.id);
    setExpanded(new Set(all));
  };

  const collapseAll = () => setExpanded(new Set());

  // ── Drag & Drop ──────────────────────────────────────
  const onDragStart = (id: string) => setDragId(id);
  const onDragOver = (_e: React.DragEvent, id: string) => {
    if (id !== dragId) setDropTarget(id);
  };
  const onDrop = (targetId: string) => {
    if (!dragId || dragId === targetId) return;

    const findAndRemove = (
      nodes: CategoryNode[],
      id: string
    ): { nodes: CategoryNode[]; removed: CategoryNode | null } => {
      let removed: CategoryNode | null = null;
      const result = nodes.filter((n) => {
        if (n.id === id) {
          removed = n;
          return false;
        }
        return true;
      });
      if (!removed) {
        return {
          nodes: result.map((n) => {
            const r = findAndRemove(n.children, id);
            if (r.removed) removed = r.removed;
            return { ...n, children: r.nodes };
          }),
          removed,
        };
      }
      return { nodes: result, removed };
    };

    const insertAfter = (
      nodes: CategoryNode[],
      targetId: string,
      nodeToInsert: CategoryNode
    ): CategoryNode[] => {
      const result: CategoryNode[] = [];
      for (const n of nodes) {
        result.push({
          ...n,
          children: insertAfter(n.children, targetId, nodeToInsert),
        });
        if (n.id === targetId) {
          result.push(nodeToInsert);
        }
      }
      return result;
    };

    const { nodes: treeWithout, removed } = findAndRemove(tree, dragId);
    if (removed) {
      const newTree = insertAfter(treeWithout, targetId, removed);
      setTree(newTree);
      toast({
        title: `Moved "${removed.name}"`,
        description: `Reordered after target node.`,
      });
    }

    setDragId(null);
    setDropTarget(null);
  };
  const onDragEnd = () => {
    setDragId(null);
    setDropTarget(null);
  };

  // ── Edit ─────────────────────────────────────────────
  const openEdit = (node: CategoryNode) => {
    setEditNode(node);
    setFormName(node.name);
    setFormSlug(node.slug);
    setFormStatus(node.status);
    setFormVerticals([...node.verticals]);
  };

  const handleEditSave = () => {
    if (!editNode) return;
    const updateNode = (nodes: CategoryNode[]): CategoryNode[] =>
      nodes.map((n) =>
        n.id === editNode.id
          ? { ...n, name: formName, slug: formSlug, status: formStatus, verticals: formVerticals }
          : { ...n, children: updateNode(n.children) }
      );
    setTree(updateNode(tree));
    toast({ title: `Updated "${formName}"` });
    setEditNode(null);
  };

  // ── Add Subcategory ──────────────────────────────────
  const openAddChild = (parent: CategoryNode) => {
    setAddParent(parent);
    setFormName("");
    setFormSlug("");
    setFormStatus("active");
    setFormVerticals([...parent.verticals]);
  };

  const handleAddChild = () => {
    if (!addParent) return;
    const newNode: CategoryNode = {
      id: `cat-new-${Date.now()}`,
      name: formName,
      slug: formSlug || formName.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
      status: formStatus,
      providerCount: 0,
      verticals: formVerticals,
      metadata: [],
      children: [],
    };
    const addChild = (nodes: CategoryNode[]): CategoryNode[] =>
      nodes.map((n) =>
        n.id === addParent.id
          ? { ...n, children: [...n.children, newNode] }
          : { ...n, children: addChild(n.children) }
      );
    setTree(addChild(tree));
    setExpanded((prev) => new Set([...prev, addParent.id]));
    toast({ title: `Added "${formName}" under "${addParent.name}"` });
    setAddParent(null);
  };

  // ── Create Root ──────────────────────────────────────
  const openCreateRoot = () => {
    setCreateRootOpen(true);
    setFormName("");
    setFormSlug("");
    setFormStatus("active");
    setFormVerticals([]);
  };

  const handleCreateRoot = () => {
    const newNode: CategoryNode = {
      id: `cat-root-${Date.now()}`,
      name: formName,
      slug: formSlug || formName.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
      status: formStatus,
      providerCount: 0,
      verticals: formVerticals,
      metadata: [],
      children: [],
    };
    setTree([...tree, newNode]);
    toast({ title: `Created root category "${formName}"` });
    setCreateRootOpen(false);
  };

  // ── Delete ───────────────────────────────────────────
  const handleDelete = () => {
    if (!deleteNode) return;
    const removeNode = (nodes: CategoryNode[]): CategoryNode[] =>
      nodes
        .filter((n) => n.id !== deleteNode.id)
        .map((n) => ({ ...n, children: removeNode(n.children) }));
    setTree(removeNode(tree));
    toast({ title: `Deleted "${deleteNode.name}"` });
    setDeleteNode(null);
  };

  // ── Overlay ──────────────────────────────────────────
  const openOverlay = (node: CategoryNode) => {
    setOverlayNode(node);
    setOverlayVerticals([...node.verticals]);
  };

  const handleOverlaySave = () => {
    if (!overlayNode) return;
    const updateNode = (nodes: CategoryNode[]): CategoryNode[] =>
      nodes.map((n) =>
        n.id === overlayNode.id
          ? { ...n, verticals: overlayVerticals }
          : { ...n, children: updateNode(n.children) }
      );
    setTree(updateNode(tree));
    toast({ title: `Updated vertical overlays for "${overlayNode.name}"` });
    setOverlayNode(null);
  };

  const toggleVertical = (v: string, list: string[], setList: (l: string[]) => void) => {
    setList(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  };

  // ── Stats ────────────────────────────────────────────
  const totalCategories = countAll(tree);
  const rootCount = tree.length;
  const activeCount = flattenTree(tree).filter((n) => n.status === "active").length;
  const draftCount = flattenTree(tree).filter((n) => n.status === "draft").length;

  // ── Form Dialog (shared between edit / add child / create root) ──
  const isFormOpen = !!editNode || !!addParent || createRootOpen;
  const formTitle = editNode
    ? `Edit: ${editNode.name}`
    : addParent
    ? `Add Subcategory to "${addParent.name}"`
    : "Create Root Category";
  const formSubmit = editNode
    ? handleEditSave
    : addParent
    ? handleAddChild
    : handleCreateRoot;
  const formClose = () => {
    setEditNode(null);
    setAddParent(null);
    setCreateRootOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold font-display tracking-tight">
            Category & Classification
          </h1>
          <p className="text-xs text-muted-foreground">
            {totalCategories} categories · {rootCount} root · Drag to reorder
          </p>
        </div>
        <Button size="sm" className="text-xs h-8" onClick={openCreateRoot}>
          <Plus className="h-3 w-3 mr-1" /> New Root Category
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Total Categories", value: totalCategories, icon: FolderTree },
          { label: "Root Categories", value: rootCount, icon: Layers },
          { label: "Active", value: activeCount, icon: Eye },
          { label: "Drafts", value: draftCount, icon: Tag },
        ].map((stat) => (
          <Card key={stat.label} className="shadow-none border">
            <CardContent className="flex items-center gap-3 p-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary/5">
                <stat.icon className="h-3.5 w-3.5 text-primary" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                  {stat.label}
                </p>
                <p className="text-sm font-semibold font-display">
                  {stat.value}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Toolbar */}
      <Card className="shadow-none border">
        <CardContent className="flex items-center gap-3 p-3">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search categories…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-8 pl-8 text-xs"
            />
          </div>
          <Button
            size="sm"
            variant="outline"
            className="text-xs h-7 px-2.5"
            onClick={expandAll}
          >
            Expand All
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="text-xs h-7 px-2.5"
            onClick={collapseAll}
          >
            Collapse All
          </Button>
        </CardContent>
      </Card>

      {/* Tree View */}
      <Card className="shadow-none border">
        <CardContent className="p-2 space-y-0.5">
          {tree.map((node) => (
            <TreeNode
              key={node.id}
              node={node}
              depth={0}
              expanded={expanded}
              toggleExpand={toggleExpand}
              onEdit={openEdit}
              onAddChild={openAddChild}
              onDelete={setDeleteNode}
              onViewOverlay={openOverlay}
              dragId={dragId}
              onDragStart={onDragStart}
              onDragOver={onDragOver}
              onDrop={onDrop}
              onDragEnd={onDragEnd}
              dropTarget={dropTarget}
              searchQuery={search}
            />
          ))}
          {tree.length === 0 && (
            <div className="py-12 text-center">
              <FolderTree className="h-8 w-8 text-muted-foreground/30 mx-auto mb-2" />
              <p className="text-xs text-muted-foreground">
                No categories yet. Create a root category to get started.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* ── Create / Edit Form Dialog ──────────────── */}
      <Dialog open={isFormOpen} onOpenChange={(open) => !open && formClose()}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-sm font-semibold font-display">
              {formTitle}
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              {editNode
                ? "Update this category's details and classification."
                : "Define the new category and assign verticals."}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <div className="space-y-1.5">
              <Label className="text-xs">Name</Label>
              <Input
                value={formName}
                onChange={(e) => {
                  setFormName(e.target.value);
                  if (!editNode) {
                    setFormSlug(
                      e.target.value
                        .toLowerCase()
                        .replace(/\s+/g, "-")
                        .replace(/[^a-z0-9-]/g, "")
                    );
                  }
                }}
                placeholder="e.g. Dermatology"
                className="h-8 text-xs"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Slug</Label>
              <Input
                value={formSlug}
                onChange={(e) => setFormSlug(e.target.value)}
                placeholder="auto-generated"
                className="h-8 text-xs font-mono"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Status</Label>
              <Select
                value={formStatus}
                onValueChange={(v) =>
                  setFormStatus(v as CategoryNode["status"])
                }
              >
                <SelectTrigger className="h-8 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active" className="text-xs">
                    Active
                  </SelectItem>
                  <SelectItem value="draft" className="text-xs">
                    Draft
                  </SelectItem>
                  <SelectItem value="archived" className="text-xs">
                    Archived
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Verticals</Label>
              <div className="grid grid-cols-2 gap-2 rounded-md border p-3">
                {verticals.map((v) => (
                  <label
                    key={v}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <Checkbox
                      checked={formVerticals.includes(v)}
                      onCheckedChange={() =>
                        toggleVertical(v, formVerticals, setFormVerticals)
                      }
                    />
                    <span className="text-xs">{v}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button
              size="sm"
              variant="outline"
              className="text-xs h-8"
              onClick={formClose}
            >
              Cancel
            </Button>
            <Button
              size="sm"
              className="text-xs h-8"
              onClick={formSubmit}
              disabled={!formName}
            >
              {editNode ? "Save Changes" : "Create"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* ── Vertical Overlay Dialog ────────────────── */}
      <Dialog
        open={!!overlayNode}
        onOpenChange={(open) => !open && setOverlayNode(null)}
      >
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-sm font-semibold font-display">
              Vertical Overlays: {overlayNode?.name}
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              Assign this category to one or more verticals. This controls which
              tenants see this category.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2 rounded-md border p-3">
            {verticals.map((v) => (
              <label
                key={v}
                className="flex items-center justify-between cursor-pointer rounded-md px-2 py-1.5 hover:bg-muted/50"
              >
                <span className="text-xs">{v}</span>
                <Checkbox
                  checked={overlayVerticals.includes(v)}
                  onCheckedChange={() =>
                    toggleVertical(v, overlayVerticals, setOverlayVerticals)
                  }
                />
              </label>
            ))}
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button
              size="sm"
              variant="outline"
              className="text-xs h-8"
              onClick={() => setOverlayNode(null)}
            >
              Cancel
            </Button>
            <Button
              size="sm"
              className="text-xs h-8"
              onClick={handleOverlaySave}
            >
              Save Overlays
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* ── Delete Confirm Dialog ──────────────────── */}
      <AlertDialog
        open={!!deleteNode}
        onOpenChange={(open) => !open && setDeleteNode(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="text-sm font-semibold">
              Delete "{deleteNode?.name}"
            </AlertDialogTitle>
            <AlertDialogDescription className="text-xs">
              This will permanently remove this category
              {deleteNode && deleteNode.children.length > 0
                ? ` and its ${countAll(deleteNode.children)} subcategories`
                : ""}
              . {deleteNode && deleteNode.providerCount > 0
                ? `${deleteNode.providerCount} providers are currently listed under this category.`
                : ""}{" "}
              This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="text-xs h-8">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              className="text-xs h-8 bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={handleDelete}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default CategoryManagement;
