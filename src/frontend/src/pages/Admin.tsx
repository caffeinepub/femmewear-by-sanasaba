import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Pencil, Plus, Trash2, X } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { ProductCategory } from "../backend";
import type { Product } from "../backend";
import {
  useAddProduct,
  useAllProducts,
  useDeleteProduct,
  useIsAdmin,
  useUpdateProduct,
} from "../hooks/useQueries";
import { formatPKR, getProductImage } from "../utils/format";

const emptyForm: Omit<Product, "id" | "createdAt"> = {
  name: "",
  description: "",
  price: BigInt(0),
  category: ProductCategory.lingerie,
  imageUrl: "",
  sizesAvailable: ["S", "M", "L", "XL"],
  inStock: true,
  isFeatured: false,
  isNewArrival: true,
};

const SKELETON_KEYS = ["sk-0", "sk-1", "sk-2", "sk-3"];

export function Admin({ onBack }: { onBack: () => void }) {
  const { data: isAdmin, isLoading: adminLoading } = useIsAdmin();
  const { data: products = [], isLoading } = useAllProducts();
  const addMutation = useAddProduct();
  const updateMutation = useUpdateProduct();
  const deleteMutation = useDeleteProduct();

  const [showForm, setShowForm] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [form, setForm] =
    useState<Omit<Product, "id" | "createdAt">>(emptyForm);
  const [deleteConfirmId, setDeleteConfirmId] = useState<bigint | null>(null);

  if (adminLoading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-12">
        <Skeleton className="h-8 w-48 mb-8" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-3xl text-primary mb-4">
          Access Restricted
        </h1>
        <p className="font-body text-muted-foreground mb-8">
          You do not have admin privileges.
        </p>
        <Button onClick={onBack} variant="outline">
          Go Back
        </Button>
      </div>
    );
  }

  function openAdd() {
    setForm(emptyForm);
    setEditProduct(null);
    setShowForm(true);
  }

  function openEdit(product: Product) {
    setEditProduct(product);
    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      imageUrl: product.imageUrl,
      sizesAvailable: product.sizesAvailable,
      inStock: product.inStock,
      isFeatured: product.isFeatured,
      isNewArrival: product.isNewArrival,
    });
    setShowForm(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const productData: Product = {
      ...form,
      id: editProduct ? editProduct.id : BigInt(0),
      createdAt: editProduct
        ? editProduct.createdAt
        : BigInt(Date.now() * 1_000_000),
    };
    try {
      if (editProduct) {
        await updateMutation.mutateAsync({
          id: editProduct.id,
          product: productData,
        });
        toast.success("Product updated!");
      } else {
        await addMutation.mutateAsync(productData);
        toast.success("Product added!");
      }
      setShowForm(false);
      setEditProduct(null);
    } catch {
      toast.error("Failed to save product.");
    }
  }

  async function handleDelete(id: bigint) {
    try {
      await deleteMutation.mutateAsync(id);
      toast.success("Product deleted.");
      setDeleteConfirmId(null);
    } catch {
      toast.error("Failed to delete product.");
    }
  }

  const isSaving = addMutation.isPending || updateMutation.isPending;

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <button
            type="button"
            onClick={onBack}
            className="font-body text-xs tracking-widest text-muted-foreground hover:text-primary transition-colors uppercase mb-2"
          >
            ← Back to Store
          </button>
          <h1 className="font-display text-3xl font-bold text-primary">
            Admin Dashboard
          </h1>
        </div>
        <Button
          type="button"
          data-ocid="admin.primary_button"
          onClick={openAdd}
          className="bg-primary text-primary-foreground hover:opacity-90"
        >
          <Plus className="w-4 h-4 mr-2" /> Add Product
        </Button>
      </div>

      {isLoading ? (
        <div data-ocid="admin.loading_state" className="space-y-3">
          {SKELETON_KEYS.map((k) => (
            <Skeleton key={k} className="h-16 w-full" />
          ))}
        </div>
      ) : products.length === 0 ? (
        <div
          data-ocid="admin.empty_state"
          className="text-center py-20 text-muted-foreground font-body"
        >
          No products yet. Add one!
        </div>
      ) : (
        <div
          data-ocid="admin.table"
          className="border border-border overflow-hidden"
        >
          <table className="w-full">
            <thead className="bg-secondary">
              <tr>
                <th className="text-left font-body text-xs tracking-widest uppercase text-muted-foreground px-4 py-3">
                  Product
                </th>
                <th className="text-left font-body text-xs tracking-widest uppercase text-muted-foreground px-4 py-3 hidden md:table-cell">
                  Category
                </th>
                <th className="text-left font-body text-xs tracking-widest uppercase text-muted-foreground px-4 py-3 hidden md:table-cell">
                  Price
                </th>
                <th className="text-left font-body text-xs tracking-widest uppercase text-muted-foreground px-4 py-3 hidden sm:table-cell">
                  Stock
                </th>
                <th className="text-right font-body text-xs tracking-widest uppercase text-muted-foreground px-4 py-3">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {products.map((product, idx) => (
                <motion.tr
                  key={String(product.id)}
                  data-ocid={`admin.row.${idx + 1}`}
                  className="border-t border-border hover:bg-muted/30 transition-colors"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: idx * 0.04 }}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={getProductImage(
                          product.imageUrl,
                          product.category,
                          idx,
                        )}
                        alt={product.name}
                        className="w-10 h-12 object-cover flex-shrink-0"
                      />
                      <span className="font-body text-sm font-medium text-foreground truncate max-w-[140px]">
                        {product.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <span className="font-body text-xs tracking-widest uppercase text-muted-foreground">
                      {product.category}
                    </span>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <span className="font-body text-sm font-semibold text-primary">
                      {formatPKR(product.price)}
                    </span>
                  </td>
                  <td className="px-4 py-3 hidden sm:table-cell">
                    <span
                      className={`font-body text-xs px-2 py-0.5 ${product.inStock ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"}`}
                    >
                      {product.inStock ? "In Stock" : "Out of Stock"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        data-ocid={`admin.edit_button.${idx + 1}`}
                        onClick={() => openEdit(product)}
                        className="p-1.5 text-muted-foreground hover:text-primary transition-colors"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      {deleteConfirmId === product.id ? (
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            data-ocid={`admin.confirm_button.${idx + 1}`}
                            onClick={() => handleDelete(product.id)}
                            disabled={deleteMutation.isPending}
                            className="font-body text-xs text-red-600 hover:underline"
                          >
                            Confirm
                          </button>
                          <button
                            type="button"
                            data-ocid={`admin.cancel_button.${idx + 1}`}
                            onClick={() => setDeleteConfirmId(null)}
                            className="p-1 text-muted-foreground hover:text-foreground"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          data-ocid={`admin.delete_button.${idx + 1}`}
                          onClick={() => setDeleteConfirmId(product.id)}
                          className="p-1.5 text-muted-foreground hover:text-destructive transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            className="absolute inset-0 bg-black/40 cursor-default"
            onClick={() => setShowForm(false)}
            aria-label="Close"
            tabIndex={-1}
          />
          <motion.div
            data-ocid="admin.modal"
            className="relative bg-card z-10 w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-secondary">
              <h2 className="font-display text-lg font-semibold text-foreground">
                {editProduct ? "Edit Product" : "Add Product"}
              </h2>
              <button
                type="button"
                data-ocid="admin.close_button"
                onClick={() => setShowForm(false)}
                className="p-1.5 text-muted-foreground hover:text-foreground"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <Label
                  htmlFor="name"
                  className="font-body text-xs tracking-widest uppercase"
                >
                  Name
                </Label>
                <Input
                  id="name"
                  data-ocid="admin.input"
                  value={form.name}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, name: e.target.value }))
                  }
                  required
                  className="mt-1"
                />
              </div>
              <div>
                <Label
                  htmlFor="desc"
                  className="font-body text-xs tracking-widest uppercase"
                >
                  Description
                </Label>
                <Textarea
                  id="desc"
                  data-ocid="admin.textarea"
                  value={form.description}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, description: e.target.value }))
                  }
                  rows={3}
                  className="mt-1"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label
                    htmlFor="price"
                    className="font-body text-xs tracking-widest uppercase"
                  >
                    Price (PKR)
                  </Label>
                  <Input
                    id="price"
                    type="number"
                    value={Number(form.price) / 100}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        price: BigInt(
                          Math.round(Number.parseFloat(e.target.value) * 100),
                        ),
                      }))
                    }
                    min={0}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label className="font-body text-xs tracking-widest uppercase">
                    Category
                  </Label>
                  <Select
                    value={form.category}
                    onValueChange={(v) =>
                      setForm((f) => ({ ...f, category: v as ProductCategory }))
                    }
                  >
                    <SelectTrigger data-ocid="admin.select" className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={ProductCategory.lingerie}>
                        Lingerie
                      </SelectItem>
                      <SelectItem value={ProductCategory.nightsuit}>
                        Night Suit
                      </SelectItem>
                      <SelectItem value={ProductCategory.undergarment}>
                        Undergarment
                      </SelectItem>
                      <SelectItem value={ProductCategory.other}>
                        Other
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label
                  htmlFor="imageUrl"
                  className="font-body text-xs tracking-widest uppercase"
                >
                  Image URL
                </Label>
                <Input
                  id="imageUrl"
                  value={form.imageUrl}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, imageUrl: e.target.value }))
                  }
                  placeholder="/assets/... or https://..."
                  className="mt-1"
                />
              </div>
              <div className="flex gap-6">
                <div className="flex items-center gap-2">
                  <Switch
                    id="inStock"
                    data-ocid="admin.switch"
                    checked={form.inStock}
                    onCheckedChange={(v) =>
                      setForm((f) => ({ ...f, inStock: v }))
                    }
                  />
                  <Label htmlFor="inStock" className="font-body text-sm">
                    In Stock
                  </Label>
                </div>
                <div className="flex items-center gap-2">
                  <Switch
                    id="isNew"
                    checked={form.isNewArrival}
                    onCheckedChange={(v) =>
                      setForm((f) => ({ ...f, isNewArrival: v }))
                    }
                  />
                  <Label htmlFor="isNew" className="font-body text-sm">
                    New Arrival
                  </Label>
                </div>
                <div className="flex items-center gap-2">
                  <Switch
                    id="featured"
                    checked={form.isFeatured}
                    onCheckedChange={(v) =>
                      setForm((f) => ({ ...f, isFeatured: v }))
                    }
                  />
                  <Label htmlFor="featured" className="font-body text-sm">
                    Featured
                  </Label>
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <Button
                  type="submit"
                  data-ocid="admin.submit_button"
                  disabled={isSaving}
                  className="flex-1 bg-primary text-primary-foreground hover:opacity-90"
                >
                  {isSaving && (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  )}
                  {editProduct ? "Save Changes" : "Add Product"}
                </Button>
                <Button
                  type="button"
                  data-ocid="admin.cancel_button"
                  variant="outline"
                  onClick={() => setShowForm(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </main>
  );
}
