"use client";

import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import ReactPaginate from "react-paginate";
import Swal from "sweetalert2";
import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import { Check, Pencil, Plus, Search, Trash2, X } from "lucide-react";
import AxiosInstance from "@/services/axios/axiosInstance";
import { getApiErrorMessage } from "@/features/api/apiError";
import { endPoints } from "@/services/endpoints/endpoints";
import { categorySchema } from "@/features/validation/adminSchema";
import { deleteCategory, fetchCategories, saveCategory } from "@/features/redux-toolkit/slice/categorySlice";
import type { RootState, AppDispatch } from "@/features/redux-toolkit/store/store";
import type { Entity } from "@/features/typescript/admin.type";
import PageHeading from "@/component/common/PageHeading";
import { TableSkeleton } from "@/component/common/skeleton";
import { PulsatingButton } from "@/components/ui/pulsating-button";

type CategoryValues = z.infer<typeof categorySchema>;
const PAGE_SIZE = 20;
const getId = (item: Entity) => String(item._id ?? item.id ?? "");
const activeOf = (item: Entity) => item.isActive !== false;

export default function CategoryManager() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<Entity | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const { items, total, loading, error, readOnlyFallback } = useSelector((state: RootState) => state.categories);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<CategoryValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: { name: "", slug: "", description: "" },
  });

  useEffect(() => { void dispatch(fetchCategories({ page })); }, [dispatch, page]);
  const visible = useMemo(() => items.filter((item) => String(item.name ?? "").toLowerCase().includes(search.trim().toLowerCase())), [items, search]);

  const openCreate = () => {
    setEditing(null);
    reset({ name: "", slug: "", description: "" });
    setModalOpen(true);
  };

  const openEdit = async (item: Entity) => {
    const decision = await Swal.fire({
      title: "Edit category?", text: `Update ${String(item.name ?? "this category")}.`,
      icon: "question", showCancelButton: true, confirmButtonColor: "#ad8841", confirmButtonText: "Continue editing",
    });
    if (!decision.isConfirmed) return;
    setEditing(item);
    reset({ name: String(item.name ?? ""), slug: String(item.slug ?? ""), description: String(item.description ?? "") });
    setModalOpen(true);
  };

  const onSubmit = async (values: CategoryValues) => {
    try {
      await dispatch(saveCategory({ id: editing ? getId(editing) : undefined, data: values })).unwrap();
      setModalOpen(false);
      await dispatch(fetchCategories({ page }));
      toast.success(editing ? "Category updated" : "Category created");
    } catch (error) {
      toast.error("Could not save category", { description: typeof error === "string" ? error : getApiErrorMessage(error, "Please try again.") });
    }
  };

  const remove = async (item: Entity) => {
    const decision = await Swal.fire({
      title: "Delete category?", text: `${String(item.name ?? "This category")} will be removed.`,
      icon: "warning", showCancelButton: true, confirmButtonColor: "#dc2626", confirmButtonText: "Delete",
    });
    if (!decision.isConfirmed) return;
    try {
      await dispatch(deleteCategory(getId(item))).unwrap();
      await dispatch(fetchCategories({ page }));
      toast.success("Category deleted");
    } catch (error) {
      toast.error("Delete failed", { description: typeof error === "string" ? error : getApiErrorMessage(error, "Please try again.") });
    }
  };

  const toggleStatus = async (item: Entity) => {
    const available = !activeOf(item);
    try {
      await AxiosInstance.put(endPoints.adminCategory.updateCategory(getId(item)), { isActive: available });
      await dispatch(fetchCategories({ page }));
      toast.success(`Category ${available ? "enabled" : "disabled"}`);
    } catch (error) {
      toast.error("Status update failed", { description: getApiErrorMessage(error, "Please try again.") });
    }
  };

  return <div className="mx-auto max-w-[1500px]">
    <PageHeading title="Astrologer Categories" description="Organize the categories used by astrologers." action={
      <PulsatingButton onClick={openCreate} disabled={readOnlyFallback} pulseColor="rgba(173, 136, 65, .28)" duration="2.4s" distance="4px" className="inline-flex items-center gap-2 rounded-xl bg-[#ad8841] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-[#ad8841]/15 hover:bg-[#967438] disabled:cursor-not-allowed disabled:opacity-50"><Plus className="h-4 w-4" />Add category</PulsatingButton>
    } />
    <div className="mb-5 flex justify-end">
      <label className="flex w-full items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 sm:w-72 dark:border-slate-800 dark:bg-slate-900"><Search className="h-4 w-4 text-slate-400" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search categories" className="w-full bg-transparent text-sm outline-none" /></label>
    </div>
    {error && <p role="alert" className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
    {readOnlyFallback && <p role="status" className="mb-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">Showing active categories from the public categories API. Admin category actions require an authorized admin session.</p>}
    <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_12px_35px_rgba(25,42,56,0.05)] dark:border-slate-800 dark:bg-slate-900">
      <div className="overflow-x-auto"><table className="w-full min-w-[700px] text-left text-sm">
        <thead className="border-b border-slate-100 bg-slate-50/80 text-xs uppercase tracking-wide text-slate-400 dark:border-slate-800 dark:bg-slate-950"><tr><th className="px-5 py-4">#</th><th className="px-5 py-4">Name</th><th className="px-5 py-4">Slug</th><th className="px-5 py-4">Status</th><th className="px-5 py-4 text-right">Actions</th></tr></thead>
        <tbody>
          {loading && items.length === 0 ? <TableSkeleton rows={8} columns={5} /> : visible.map((item, index) => <tr key={getId(item)} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/70 dark:border-slate-800 dark:hover:bg-slate-950">
            <td className="px-5 py-4 text-slate-400">{(page - 1) * PAGE_SIZE + index + 1}</td>
            <td className="px-5 py-4 font-semibold text-slate-700 dark:text-slate-200">{String(item.name ?? "—")}</td>
            <td className="px-5 py-4 text-slate-500">{String(item.slug ?? "—")}</td>
            <td className="px-5 py-4"><button disabled={readOnlyFallback} aria-label={`Set ${String(item.name)} ${activeOf(item) ? "unavailable" : "available"}`} role="switch" aria-checked={activeOf(item)} onClick={() => void toggleStatus(item)} className={`relative h-7 w-12 rounded-full transition disabled:cursor-not-allowed disabled:opacity-40 ${activeOf(item) ? "bg-[#185b6b]" : "bg-slate-200 dark:bg-slate-700"}`}><span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition ${activeOf(item) ? "left-6" : "left-1"}`} /></button></td>
            <td className="px-5 py-4"><div className="flex justify-end gap-2"><button disabled={readOnlyFallback} onClick={() => void openEdit(item)} className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#947438] disabled:cursor-not-allowed disabled:opacity-40 dark:hover:bg-slate-800"><Pencil className="h-4 w-4" />Edit</button><button disabled={readOnlyFallback} onClick={() => void remove(item)} className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"><Trash2 className="h-4 w-4" />Delete</button></div></td>
          </tr>)}
          {!loading && visible.length === 0 && <tr><td colSpan={5} className="px-5 py-16 text-center text-slate-400">No categories found.</td></tr>}
        </tbody>
      </table></div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 px-5 py-3 text-sm text-slate-500 dark:border-slate-800"><span>Showing {total ? (page - 1) * PAGE_SIZE + 1 : 0} to {Math.min(page * PAGE_SIZE, total)} of {total} entries</span>{total > PAGE_SIZE && <ReactPaginate pageCount={Math.ceil(total / PAGE_SIZE)} forcePage={page - 1} onPageChange={({ selected }) => setPage(selected + 1)} pageRangeDisplayed={3} marginPagesDisplayed={1} breakLabel="…" previousLabel="‹" nextLabel="›" containerClassName="flex items-center gap-1" pageLinkClassName="grid h-9 min-w-9 place-items-center rounded-lg px-2 hover:bg-slate-100 dark:hover:bg-slate-800" activeLinkClassName="bg-[#ad8841] text-white hover:bg-[#ad8841]" previousLinkClassName="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 dark:border-slate-700" nextLinkClassName="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 dark:border-slate-700" disabledClassName="opacity-40" />}</div>
    </div>
    {modalOpen && <div role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setModalOpen(false); }} className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 p-4 backdrop-blur-sm"><section role="dialog" aria-modal="true" aria-labelledby="category-modal-title" className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-900"><div className="mb-5 flex items-center justify-between"><h2 id="category-modal-title" className="text-lg font-semibold">{editing ? "Edit category" : "Add category"}</h2><button onClick={() => setModalOpen(false)} aria-label="Close" className="rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800"><X className="h-4 w-4" /></button></div><form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div><label className="mb-1 block text-sm font-medium">Category name</label><input {...register("name")} className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-[#ad8841] dark:border-slate-700 dark:bg-slate-950" />{errors.name && <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>}</div>
      <div><label className="mb-1 block text-sm font-medium">Slug</label><input {...register("slug")} placeholder="vedic-astrology" className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-[#ad8841] dark:border-slate-700 dark:bg-slate-950" />{errors.slug && <p className="mt-1 text-xs text-red-600">{errors.slug.message}</p>}</div>
      <div><label className="mb-1 block text-sm font-medium">Description</label><textarea {...register("description")} rows={3} className="w-full resize-y rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-[#ad8841] dark:border-slate-700 dark:bg-slate-950" />{errors.description && <p className="mt-1 text-xs text-red-600">{errors.description.message}</p>}</div>
      <div className="flex justify-end gap-2 pt-2"><button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border border-slate-200 px-4 py-2 text-sm dark:border-slate-700">Cancel</button><button disabled={isSubmitting} className="inline-flex items-center gap-2 rounded-xl bg-[#ad8841] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"><Check className="h-4 w-4" />{isSubmitting ? "Saving…" : "Save category"}</button></div>
    </form></section></div>}
  </div>;
}
