"use client";

import { useEffect, useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import ReactPaginate from "react-paginate";
import Swal from "sweetalert2";
import { toast } from "sonner";
import { Check, LoaderCircle, Pencil, Plus, Search, Trash2, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import PageHeading from "@/component/common/PageHeading";
import { TableSkeleton } from "@/component/common/skeleton";
import GemstoneImageFields from "@/component/catalog/GemstoneImageFields";
import { PulsatingButton } from "@/components/ui/pulsating-button";
import { adminApi, getDistinctGemstoneCategories, PAGE_SIZE } from "@/features/api/adminApi";
import { getApiErrorMessage } from "@/features/api/apiError";
import { adminQueries } from "@/features/tanstack-query/adminQueries";
import { fetchCategories } from "@/features/redux-toolkit/slice/categorySlice";
import type { AppDispatch, RootState } from "@/features/redux-toolkit/store/store";
import type { AdminSection, Entity } from "@/features/typescript/admin.type";
import { astrologerSchema, gemstoneSchema } from "@/features/validation/adminSchema";

type FormState = Record<string, string>;
const idOf = (item: Entity) => String(item._id ?? item.id ?? "");
const nameOf = (item: Entity) => String(item.name ?? item.title ?? "—");
const available = (item: Entity) => item.isActive !== false && !["inactive", "unavailable", "false"].includes(String(item.status ?? "active").toLowerCase());
const EMPTY_ROWS: Entity[] = [];

export default function CatalogManager({ section, initialItems, initialTotal, initialCategories = [], categoryFilter, onGemstoneCreated }: { section: AdminSection; initialItems: Entity[]; initialTotal?: number; initialCategories?: Entity[]; categoryFilter?: string; onGemstoneCreated?: (category: string) => void }) {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<Entity | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [mainImageFile, setMainImageFile] = useState<File | null>(null);
  const [galleryFiles, setGalleryFiles] = useState<File[]>([]);
  const [isSubmittingForm, setIsSubmittingForm] = useState(false);
  const queryClient = useQueryClient();
  const dispatch = useDispatch<AppDispatch>();
  const categories = useSelector((state: RootState) => state.categories.items);
  const gemstoneCategoryQuery = useQuery({ queryKey: ["admin", "gemstone-category-values"], queryFn: getDistinctGemstoneCategories, enabled: section === "gemstones", staleTime: 30_000 });
  const query = useQuery({ ...adminQueries.list(section, page, categoryFilter), initialData: page === 1 && !categoryFilter && initialItems.length ? { items: initialItems, total: initialTotal ?? initialItems.length, page: 1, limit: PAGE_SIZE } : undefined });
  const rows = query.data?.items ?? EMPTY_ROWS;
  const total = query.data?.total ?? 0;
  const pageCount = Math.ceil(total / PAGE_SIZE);
  const categoryRows = section === "astrologers"
    ? (categories.length ? categories : initialCategories)
    : gemstoneCategoryQuery.data ?? [];
  useEffect(() => { if (section === "astrologers") void dispatch(fetchCategories({ page: 1 })); }, [dispatch, section]);
  const visibleRows = useMemo(() => rows.filter((item) => nameOf(item).toLowerCase().includes(search.trim().toLowerCase())), [rows, search]);
  const refreshCatalog = () => Promise.all([
    queryClient.invalidateQueries({ queryKey: ["admin", section] }),
    ...(section === "gemstones" ? [queryClient.invalidateQueries({ queryKey: ["admin", "gemstone-category-values"] })] : []),
  ]);
  const saveMutation = useMutation({ mutationFn: ({ id, values }: { id?: string; values: Record<string, unknown> }) => adminApi.save(section, id, values), onSuccess: refreshCatalog });
  const deleteMutation = useMutation({ mutationFn: (id: string) => adminApi.remove(section, id), onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin", section] }) });

  const initialForm = (item?: Entity | null): FormState => {
    const weight = item?.weight && typeof item.weight === "object" ? item.weight as Record<string, unknown> : {};
    const listValue = (value: unknown) => Array.isArray(value) ? value.map(String).join(", ") : "";
    return {
      name: String(item?.name ?? item?.title ?? ""), email: String(item?.email ?? ""), phone: String(item?.phone ?? ""),
      category: section === "astrologers"
        ? String(item?.categoryId ?? (typeof item?.category === "object" && item.category ? item.category._id : item?.category) ?? "")
        : String(item?.category ?? ""),
      slug: String(item?.slug ?? ""), hindiName: String(item?.hindiName ?? ""),
      status: String(item?.status ?? (item?.isActive === false ? "inactive" : "active")),
      experience: String(item?.experience ?? "0"), specialization: listValue(item?.specialization),
      languages: listValue(item?.languages), price: String(item?.price ?? ""),
      pricePerMinute: String(item?.pricePerMinute ?? ""), bio: String(item?.bio ?? ""), planet: String(item?.planet ?? ""),
      description: String(item?.description ?? ""), benefits: listValue(item?.benefits),
      weightMin: weight.min === undefined ? "" : String(weight.min),
      weightMax: weight.max === undefined ? "" : String(weight.max),
      weightUnit: String(weight.unit ?? ""), metal: listValue(item?.metal), suitableFor: listValue(item?.suitableFor),
      wearingFinger: String(item?.wearingFinger ?? ""), wearingDay: String(item?.wearingDay ?? ""),
      wearingMantra: String(item?.wearingMantra ?? ""),
      image: String(item?.image ?? ""), profileImage: String(item?.profileImage ?? ""),
    };
  };
  const selectMainImage = (file: File | null) => {
    if (file && !file.type.startsWith("image/")) { toast.error("Choose an image file"); return; }
    if (file && file.size > 5 * 1024 * 1024) { toast.error("Image must be 5 MB or smaller"); return; }
    setMainImageFile(file);
    if (file) setFieldErrors((current) => ({ ...current, image: "" }));
  };
  const selectGalleryImages = (files: File[]) => {
    if (files.length > 10) toast.error("Select no more than 10 gallery images at a time");
    const validFiles = files.slice(0, 10).filter((file) => {
      if (!file.type.startsWith("image/")) { toast.error(`${file.name} is not an image`); return false; }
      if (file.size > 5 * 1024 * 1024) { toast.error(`${file.name} exceeds the 5 MB limit`); return false; }
      return true;
    });
    setGalleryFiles(validFiles);
  };
  const startEdit = async (item: Entity) => {
    const decision = await Swal.fire({ title: `Edit ${section === "astrologers" ? "astrologer" : "gemstone"}?`, text: `Update ${nameOf(item)}.`, icon: "question", showCancelButton: true, confirmButtonColor: "#ad8841", confirmButtonText: "Continue editing" });
    if (decision.isConfirmed) { setEditing(item); setFieldErrors({}); setMainImageFile(null); setGalleryFiles([]); setModalOpen(true); }
  };
  const startCreate = () => { setEditing(null); setFieldErrors({}); setMainImageFile(null); setGalleryFiles([]); setModalOpen(true); };
  const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const raw = Object.fromEntries(new FormData(event.currentTarget).entries());
    const schema = section === "astrologers" ? astrologerSchema : gemstoneSchema;
    const result = schema.safeParse(raw);
    if (!result.success) { setFieldErrors(Object.fromEntries(result.error.issues.map((issue) => [String(issue.path[0]), issue.message]))); return; }
    if (section === "gemstones" && !editing && !mainImageFile) {
      setFieldErrors({ image: "Select a main image" });
      return;
    }
    setFieldErrors({});
    setIsSubmittingForm(true);
    try {
      const values = result.data as Record<string, unknown>;
      if (section === "gemstones") {
        const gemstoneId = editing ? idOf(editing) : undefined;
        await saveMutation.mutateAsync({ id: gemstoneId, values: { ...values, imageFile: mainImageFile, galleryFiles: mainImageFile && gemstoneId ? [] : galleryFiles } });
        if (gemstoneId && mainImageFile && galleryFiles.length) {
          await saveMutation.mutateAsync({ id: gemstoneId, values: { name: values.name, galleryFiles } });
        }
      } else {
        await saveMutation.mutateAsync({ id: editing ? idOf(editing) : undefined, values });
      }
      if (section === "gemstones" && !editing) onGemstoneCreated?.(String(result.data.category ?? ""));
      setModalOpen(false);
      toast.success(editing ? "Changes saved" : `${section === "astrologers" ? "Astrologer" : "Gemstone"} created successfully`);
    } catch (error) { toast.error("Could not save", { description: getApiErrorMessage(error, "Please check the API and try again.") }); }
    finally { setIsSubmittingForm(false); }
  };
  const handleDelete = async (item: Entity) => {
    const decision = await Swal.fire({ title: "Delete this item?", text: `${nameOf(item)} will be removed.`, icon: "warning", showCancelButton: true, confirmButtonColor: "#dc2626", confirmButtonText: "Delete" });
    if (!decision.isConfirmed) return;
    try {
      await deleteMutation.mutateAsync(idOf(item));
      if (page > 1 && rows.length === 1) setPage(page - 1);
      toast.success(`${section === "astrologers" ? "Astrologer" : "Gemstone"} deleted`);
    }
    catch (error) { toast.error("Delete failed", { description: getApiErrorMessage(error, "Please try again.") }); }
  };
  const toggle = async (item: Entity) => {
    const next = !available(item);
    try {
      if (section === "gemstones") await adminApi.setGemstoneStatus(idOf(item), next);
      else await adminApi.save(section, idOf(item), { isActive: next });
      await queryClient.invalidateQueries({ queryKey: ["admin", section] });
      toast.success(next ? "Marked available" : "Marked unavailable");
    } catch (error) { toast.error("Status update failed", { description: getApiErrorMessage(error, "Please try again.") }); }
  };

  const removeGemstoneImage = async (kind: "main" | "gallery", imageId?: string) => {
    if (!editing || section !== "gemstones") return;
    const decision = await Swal.fire({ title: "Remove image?", text: "This image will be deleted from Cloudinary and the gemstone.", icon: "warning", showCancelButton: true, confirmButtonColor: "#dc2626", confirmButtonText: "Remove image" });
    if (!decision.isConfirmed) return;
    try {
      if (kind === "main") await adminApi.deleteGemstoneMainImage(idOf(editing));
      else if (imageId) await adminApi.deleteGemstoneGalleryImage(idOf(editing), imageId);
      await refreshCatalog();
      const response = await adminApi.list("gemstones", page, PAGE_SIZE, categoryFilter);
      queryClient.setQueryData(adminQueries.list("gemstones", page, categoryFilter).queryKey, response);
      const updatedGemstone = response.items.find((item) => idOf(item) === idOf(editing));
      if (updatedGemstone) setEditing(updatedGemstone);
      toast.success("Image removed");
    } catch (error) {
      toast.error("Could not remove image", { description: getApiErrorMessage(error, "Please try again.") });
    }
  };

  const title = section === "astrologers" ? "Astrologers" : categoryFilter ? `${categoryFilter} Gemstones` : "All Gemstones";
  const fields = section === "astrologers"
    ? ["name", "email", "phone", "category", "experience", "specialization", "languages", "pricePerMinute", "profileImage", "bio"]
    : ["name", "slug", "hindiName", "planet", "category", "description", "benefits", "weightMin", "weightMax", "weightUnit", "metal", "suitableFor", "price", "wearingFinger", "wearingDay", "wearingMantra", "status"];
  const labels: Record<string, string> = { name: "Name", email: "Email", phone: "Phone", category: "Category", slug: "Slug", experience: "Experience (years)", specialization: "Specializations (comma separated)", languages: "Languages (comma separated)", pricePerMinute: "Price per minute", price: "Price", bio: "Bio", planet: "Planet", hindiName: "Hindi name", description: "Description", benefits: "Benefits (comma separated)", weightMin: "Minimum weight", weightMax: "Maximum weight", weightUnit: "Weight unit", metal: "Metals (comma separated)", suitableFor: "Suitable for (comma separated)", wearingFinger: "Wearing finger", wearingDay: "Wearing day", wearingMantra: "Wearing mantra", status: "Status", image: "Image", profileImage: "Profile image URL" };
  const inputType = (field: string) => ["price", "pricePerMinute", "experience", "weightMin", "weightMax"].includes(field) ? "number" : field === "email" ? "email" : field === "phone" ? "tel" : "text";

  return <div className="mx-auto max-w-[1500px]">
    {section === "gemstones" && isSubmittingForm && (mainImageFile || galleryFiles.length > 0) && <div role="alert" aria-live="assertive" aria-busy="true" className="fixed inset-0 z-[100] grid place-items-center bg-slate-950/70 p-6 backdrop-blur-sm"><div className="flex w-full max-w-sm flex-col items-center rounded-2xl border border-white/10 bg-white p-8 text-center shadow-2xl dark:bg-slate-900"><LoaderCircle className="h-12 w-12 animate-spin text-[#ad8841]" /><h2 className="mt-5 text-lg font-semibold">Uploading gemstone images</h2><p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Please keep this page open while images are uploaded and saved.</p></div></div>}
    <PageHeading title={title} description={`Manage your ${title.toLowerCase()} catalog.`} action={<PulsatingButton onClick={startCreate} pulseColor="rgba(173, 136, 65, .28)" duration="2.4s" distance="4px" className="inline-flex items-center gap-2 rounded-xl bg-[#ad8841] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-[#ad8841]/15 hover:bg-[#967438]"><Plus className="h-4 w-4" />Add {section === "astrologers" ? "astrologer" : "gemstone"}</PulsatingButton>} />
    <div className="mb-5 flex justify-end"><label className="flex w-full items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 sm:w-72 dark:border-slate-800 dark:bg-slate-900"><Search className="h-4 w-4 text-slate-400" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={`Search ${title.toLowerCase()}`} className="w-full bg-transparent text-sm outline-none" /></label></div>
    {query.isError && <p role="alert" className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">Could not load {title.toLowerCase()}. Check that the API is running.</p>}
    <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_12px_35px_rgba(25,42,56,0.05)] dark:border-slate-800 dark:bg-slate-900"><div className="overflow-x-auto"><table className="w-full min-w-[850px] text-left text-sm"><thead className="border-b border-slate-100 bg-slate-50/80 text-xs uppercase tracking-wide text-slate-400 dark:border-slate-800 dark:bg-slate-950"><tr><th className="px-5 py-4">#</th><th className="px-5 py-4">Name</th><th className="px-5 py-4">{section === "astrologers" ? "Email / phone" : "Category"}</th><th className="px-5 py-4">{section === "astrologers" ? "Experience" : "Price"}</th><th className="px-5 py-4">Status</th><th className="px-5 py-4 text-right">Actions</th></tr></thead><tbody>{query.isPending ? <TableSkeleton rows={8} columns={6} /> : visibleRows.map((item, index) => <tr key={idOf(item)} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/70 dark:border-slate-800 dark:hover:bg-slate-950"><td className="px-5 py-4 text-slate-400">{(page - 1) * PAGE_SIZE + index + 1}</td><td className="px-5 py-4 font-semibold">{nameOf(item)}</td><td className="px-5 py-4 text-slate-500">{section === "astrologers" ? <>{String(item.email ?? "—")}<span className="block text-xs">{String(item.phone ?? "")}</span></> : String(typeof item.category === "object" && item.category ? item.category.name ?? "—" : item.category ?? "—")}</td><td className="px-5 py-4 text-slate-500">{section === "astrologers" ? `${String(item.experience ?? 0)} yrs` : `₹${String(item.price ?? 0)}`}</td><td className="px-5 py-4"><button aria-label={`Set ${nameOf(item)} ${available(item) ? "unavailable" : "available"}`} role="switch" aria-checked={available(item)} onClick={() => void toggle(item)} className={`relative h-7 w-12 rounded-full transition ${available(item) ? "bg-[#185b6b]" : "bg-slate-200 dark:bg-slate-700"}`}><span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition ${available(item) ? "left-6" : "left-1"}`} /></button></td><td className="px-5 py-4"><div className="flex justify-end gap-2"><button onClick={() => void startEdit(item)} className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#947438] dark:hover:bg-slate-800"><Pencil className="h-4 w-4" />Edit</button><button onClick={() => void handleDelete(item)} className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-red-600 hover:bg-red-50"><Trash2 className="h-4 w-4" />Delete</button></div></td></tr>)}{!query.isPending && visibleRows.length === 0 && <tr><td colSpan={6} className="px-5 py-16 text-center text-slate-400">No {title.toLowerCase()} found.</td></tr>}</tbody></table></div><div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 px-5 py-3 text-sm text-slate-500 dark:border-slate-800"><span>Showing {total ? (page - 1) * PAGE_SIZE + 1 : 0} to {Math.min(page * PAGE_SIZE, total)} of {total} entries</span>{pageCount > 1 && <ReactPaginate pageCount={pageCount} forcePage={Math.min(page - 1, pageCount - 1)} onPageChange={({ selected }) => setPage(selected + 1)} pageRangeDisplayed={3} marginPagesDisplayed={1} breakLabel="…" previousLabel="‹" nextLabel="›" containerClassName="flex items-center gap-1" pageLinkClassName="grid h-9 min-w-9 place-items-center rounded-lg px-2 hover:bg-slate-100 dark:hover:bg-slate-800" activeLinkClassName="bg-[#ad8841] text-white hover:bg-[#ad8841]" previousLinkClassName="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 dark:border-slate-700" nextLinkClassName="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 dark:border-slate-700" disabledClassName="opacity-40" />}</div></div>
    {modalOpen && <div role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget && !isSubmittingForm) setModalOpen(false); }} className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 p-4 backdrop-blur-sm"><section role="dialog" aria-modal="true" className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-900"><div className="mb-5 flex items-center justify-between"><h2 className="text-lg font-semibold">{editing ? "Edit" : "Add"} {section === "astrologers" ? "astrologer" : "gemstone"}</h2><button onClick={() => setModalOpen(false)} disabled={isSubmittingForm} aria-label="Close" className="rounded-lg p-2 hover:bg-slate-100 disabled:opacity-40 dark:hover:bg-slate-800"><X className="h-4 w-4" /></button></div><form onSubmit={handleSave} className="grid gap-4 sm:grid-cols-2">{fields.map((field) => <div key={field} className={["bio", "description", "category", "specialization", "languages", "benefits", "metal", "suitableFor", "wearingMantra", "image", "profileImage"].includes(field) ? "sm:col-span-2" : ""}><label className="mb-1 block text-sm font-medium">{labels[field]}</label>{field === "category" && section === "astrologers" ? <select name={field} defaultValue={initialForm(editing).category} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 outline-none focus:border-[#ad8841] dark:border-slate-700 dark:bg-slate-950"><option value="">Select category</option>{categoryRows.map((category) => <option key={idOf(category)} value={idOf(category)}>{nameOf(category)}</option>)}</select> : field === "category" ? <><input name={field} list="gemstone-category-values" defaultValue={initialForm(editing).category} placeholder="Choose an existing gemstone category" className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-[#ad8841] dark:border-slate-700 dark:bg-slate-950" /><datalist id="gemstone-category-values">{categoryRows.map((category) => <option key={idOf(category)} value={nameOf(category)} />)}</datalist></> : field === "status" && section === "gemstones" ? <select name={field} defaultValue={initialForm(editing).status} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 outline-none focus:border-[#ad8841] dark:border-slate-700 dark:bg-slate-950"><option value="active">Active</option><option value="inactive">Inactive</option></select> : field === "bio" || field === "description" || ["benefits", "metal", "suitableFor", "wearingMantra"].includes(field) ? <textarea name={field} defaultValue={initialForm(editing)[field]} rows={3} className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-[#ad8841] dark:border-slate-700 dark:bg-slate-950" /> : <input name={field} type={inputType(field)} min={inputType(field) === "number" ? "0" : undefined} step={field === "price" || field === "pricePerMinute" ? "0.01" : "1"} defaultValue={initialForm(editing)[field]} className="w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-[#ad8841] dark:border-slate-700 dark:bg-slate-950" />}{fieldErrors[field] && <p className="mt-1 text-xs text-red-600">{fieldErrors[field]}</p>}</div>)}{section === "gemstones" && <GemstoneImageFields gemstone={editing} mainImageFile={mainImageFile} galleryFiles={galleryFiles} imageError={fieldErrors.image} onMainImageChange={selectMainImage} onGalleryChange={selectGalleryImages} onDeleteMainImage={() => void removeGemstoneImage("main")} onDeleteGalleryImage={(imageId) => void removeGemstoneImage("gallery", imageId)} isDeleting={isSubmittingForm || saveMutation.isPending} />}<div className="flex justify-end gap-2 pt-2 sm:col-span-2"><button type="button" onClick={() => setModalOpen(false)} disabled={isSubmittingForm} className="rounded-xl border border-slate-200 px-4 py-2 text-sm disabled:opacity-40 dark:border-slate-700">Cancel</button><button disabled={isSubmittingForm || saveMutation.isPending} className="inline-flex items-center gap-2 rounded-xl bg-[#ad8841] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"><Check className="h-4 w-4" />{isSubmittingForm ? (section === "gemstones" && (mainImageFile || galleryFiles.length > 0) ? "Uploading gemstone…" : "Saving…") : section === "gemstones" && !editing ? "Upload gemstone" : "Save"}</button></div></form></section></div>}
  </div>;
}
