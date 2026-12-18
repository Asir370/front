import React, { useState } from 'react';
import { Search, Download, CheckCircle2, Sliders, Plus } from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Modal } from '../../components/ui/Modal';
import { ADMIN_NAV_ITEMS } from './adminNav';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { REVENUE_CHART_DATA } from '../../data/mockData';
import type { Dealer, PriceList } from '../../types';

export const AdminDealersPage: React.FC = () => {
  const { dealers, addDealer } = useData();
  const { showToast } = useToast();
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    contactPerson: '',
    email: '',
    phone: '',
    region: '',
    tier: 'Gold' as Dealer['tier'],
    creditLimit: 100000,
  });

  const filtered = dealers.filter(
    (d) =>
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.region.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    addDealer({
      ...form,
      outstandingBalance: 0,
      status: 'Active',
      assignedSalesRep: 'Unassigned',
    });
    showToast('Dealer added', `${form.name} has been added.`, 'success');
    setForm({
      name: '',
      contactPerson: '',
      email: '',
      phone: '',
      region: '',
      tier: 'Gold',
      creditLimit: 100000,
    });
    setOpen(false);
  };

  return (
    <DashboardLayout
      navItems={ADMIN_NAV_ITEMS}
      pageTitle="Dealers"
      pageSubtitle="Authorized wholesale distributors, credit limits, and regional tiers"
    >
      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm mb-5 flex flex-wrap items-center justify-between gap-4">
        <div className="relative flex-1 min-w-[220px] max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search dealers or regions..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-4 py-2 text-sm focus:border-blue-500 focus:bg-white focus:outline-none"
          />
        </div>
        <button
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
        >
          <Plus className="h-4 w-4" />
          Add Dealer
        </button>
      </div>

      <div className="rounded-2xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200/80 text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-6 py-3.5 font-semibold">Dealer</th>
                <th className="px-4 py-3.5 font-semibold">Region</th>
                <th className="px-4 py-3.5 font-semibold">Tier</th>
                <th className="px-4 py-3.5 font-semibold">Credit Limit</th>
                <th className="px-4 py-3.5 font-semibold">Outstanding</th>
                <th className="px-4 py-3.5 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-sm text-slate-500">
                    No dealers added yet. Click <strong>Add Dealer</strong> to create one.
                  </td>
                </tr>
              ) : (
                filtered.map((d) => (
                  <tr key={d.id} className="hover:bg-slate-50/80">
                    <td className="px-6 py-4">
                      <p className="font-semibold text-slate-900">{d.name}</p>
                      <p className="text-xs text-slate-500">
                        {d.contactPerson} • {d.phone}
                      </p>
                    </td>
                    <td className="px-4 py-4 text-xs text-slate-700">{d.region}</td>
                    <td className="px-4 py-4">
                      <StatusBadge label={d.tier} />
                    </td>
                    <td className="px-4 py-4 font-semibold text-slate-800">
                      ${d.creditLimit.toLocaleString()}
                    </td>
                    <td className="px-4 py-4 font-semibold text-rose-600">
                      ${d.outstandingBalance.toLocaleString()}
                    </td>
                    <td className="px-4 py-4">
                      <StatusBadge label={d.status} dot />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={open} onClose={() => setOpen(false)} title="Add Dealer" maxWidth="max-w-lg">
        <form onSubmit={handleCreate} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              required
              placeholder="Company Name *"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
            <input
              required
              placeholder="Contact Person *"
              value={form.contactPerson}
              onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
            <input
              required
              type="email"
              placeholder="Email *"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
            <input
              required
              placeholder="Phone *"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
            <input
              required
              placeholder="Region / City *"
              value={form.region}
              onChange={(e) => setForm({ ...form, region: e.target.value })}
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
            <select
              value={form.tier}
              onChange={(e) => setForm({ ...form, tier: e.target.value as Dealer['tier'] })}
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            >
              <option value="Platinum">Platinum</option>
              <option value="Gold">Gold</option>
              <option value="Silver">Silver</option>
            </select>
          </div>
          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Save Dealer
            </button>
          </div>
        </form>
      </Modal>
    </DashboardLayout>
  );
};

export const AdminRetailersPage: React.FC = () => {
  const { retailers, addRetailer } = useData();
  const { showToast } = useToast();
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    storeName: '',
    ownerName: '',
    email: '',
    phone: '',
    city: '',
    linkedDealer: '',
    monthlyVolume: 0,
  });

  const filtered = retailers.filter(
    (r) =>
      r.storeName.toLowerCase().includes(search.toLowerCase()) ||
      r.city.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.storeName.trim()) return;
    addRetailer({ ...form, status: 'Active', assignedSalesRep: 'Unassigned' });
    showToast('Retailer added', `${form.storeName} has been added.`, 'success');
    setForm({ storeName: '', ownerName: '', email: '', phone: '', city: '', linkedDealer: '', monthlyVolume: 0 });
    setOpen(false);
  };

  return (
    <DashboardLayout
      navItems={ADMIN_NAV_ITEMS}
      pageTitle="Retailers"
      pageSubtitle="Downstream retail stores linked to E26 Trade regional dealers"
    >
      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm mb-5 flex flex-wrap items-center justify-between gap-4">
        <div className="relative flex-1 min-w-[220px] max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search stores or cities..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-4 py-2 text-sm focus:border-blue-500 focus:bg-white focus:outline-none"
          />
        </div>
        <button
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
        >
          <Plus className="h-4 w-4" />
          Add Retailer
        </button>
      </div>

      <div className="rounded-2xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200/80 text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-6 py-3.5 font-semibold">Retail Store</th>
                <th className="px-4 py-3.5 font-semibold">City</th>
                <th className="px-4 py-3.5 font-semibold">Linked Dealer</th>
                <th className="px-4 py-3.5 font-semibold">Monthly Volume</th>
                <th className="px-4 py-3.5 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-sm text-slate-500">
                    No retailers added yet. Click <strong>Add Retailer</strong> to create one.
                  </td>
                </tr>
              ) : (
                filtered.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50/80">
                    <td className="px-6 py-4">
                      <p className="font-semibold text-slate-900">{r.storeName}</p>
                      <p className="text-xs text-slate-500">
                        {r.ownerName} • {r.email}
                      </p>
                    </td>
                    <td className="px-4 py-4 text-xs text-slate-700">{r.city}</td>
                    <td className="px-4 py-4 text-xs text-slate-700">{r.linkedDealer || 'Direct'}</td>
                    <td className="px-4 py-4 font-semibold text-slate-900">
                      ${r.monthlyVolume.toLocaleString()}
                    </td>
                    <td className="px-4 py-4">
                      <StatusBadge label={r.status} dot />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={open} onClose={() => setOpen(false)} title="Add Retailer" maxWidth="max-w-lg">
        <form onSubmit={handleCreate} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              required
              placeholder="Store Name *"
              value={form.storeName}
              onChange={(e) => setForm({ ...form, storeName: e.target.value })}
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
            <input
              required
              placeholder="Owner Name *"
              value={form.ownerName}
              onChange={(e) => setForm({ ...form, ownerName: e.target.value })}
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
            <input
              required
              type="email"
              placeholder="Email *"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
            <input
              required
              placeholder="City *"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
          </div>
          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Save Retailer
            </button>
          </div>
        </form>
      </Modal>
    </DashboardLayout>
  );
};

export const AdminProductsPage: React.FC = () => {
  const { products, addProduct } = useData();
  const { showToast } = useToast();
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    sku: '',
    name: '',
    category: '',
    supplier: '',
    wholesalePrice: 0,
    mrp: 0,
    stockQty: 0,
    reorderLevel: 20,
    unit: 'Units',
  });

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.sku.trim() || !form.name.trim()) return;
    addProduct(form);
    showToast('Product added', `${form.name} (${form.sku}) added to catalog.`, 'success');
    setForm({
      sku: '',
      name: '',
      category: '',
      supplier: '',
      wholesalePrice: 0,
      mrp: 0,
      stockQty: 0,
      reorderLevel: 20,
      unit: 'Units',
    });
    setOpen(false);
  };

  return (
    <DashboardLayout
      navItems={ADMIN_NAV_ITEMS}
      pageTitle="Products"
      pageSubtitle="Master wholesale catalog, SKU pricing, and warehouse availability"
    >
      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm mb-5 flex flex-wrap items-center justify-between gap-4">
        <div className="relative flex-1 min-w-[220px] max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search SKU or product name..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-4 py-2 text-sm focus:border-blue-500 focus:bg-white focus:outline-none"
          />
        </div>
        <button
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
        >
          <Plus className="h-4 w-4" />
          Add Product
        </button>
      </div>

      <div className="rounded-2xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200/80 text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-6 py-3.5 font-semibold">SKU & Product</th>
                <th className="px-4 py-3.5 font-semibold">Category</th>
                <th className="px-4 py-3.5 font-semibold">Wholesale Price</th>
                <th className="px-4 py-3.5 font-semibold">Stock</th>
                <th className="px-4 py-3.5 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-sm text-slate-500">
                    No products in catalog yet. Click <strong>Add Product</strong> to create one.
                  </td>
                </tr>
              ) : (
                filtered.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/80">
                    <td className="px-6 py-4">
                      <p className="font-semibold text-slate-900">{p.name}</p>
                      <p className="text-xs text-slate-500">
                        {p.sku} • {p.supplier}
                      </p>
                    </td>
                    <td className="px-4 py-4 text-xs text-slate-700">{p.category}</td>
                    <td className="px-4 py-4 font-semibold text-slate-900">
                      ${p.wholesalePrice}{' '}
                      <span className="text-xs font-normal text-slate-400">(MRP ${p.mrp})</span>
                    </td>
                    <td className="px-4 py-4 font-semibold text-slate-800">
                      {p.stockQty} {p.unit}
                    </td>
                    <td className="px-4 py-4">
                      <StatusBadge label={p.status} dot />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={open} onClose={() => setOpen(false)} title="Add Product" maxWidth="max-w-lg">
        <form onSubmit={handleCreate} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              required
              placeholder="SKU *"
              value={form.sku}
              onChange={(e) => setForm({ ...form, sku: e.target.value })}
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
            <input
              required
              placeholder="Product Name *"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
            <input
              required
              placeholder="Category *"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
            <input
              placeholder="Supplier"
              value={form.supplier}
              onChange={(e) => setForm({ ...form, supplier: e.target.value })}
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
            <input
              required
              type="number"
              min={1}
              placeholder="Wholesale Price ($) *"
              value={form.wholesalePrice || ''}
              onChange={(e) => setForm({ ...form, wholesalePrice: Number(e.target.value) })}
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
            <input
              required
              type="number"
              min={0}
              placeholder="Initial Stock Qty *"
              value={form.stockQty || ''}
              onChange={(e) => setForm({ ...form, stockQty: Number(e.target.value) })}
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
          </div>
          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Save Product
            </button>
          </div>
        </form>
      </Modal>
    </DashboardLayout>
  );
};

export const AdminSuppliersPage: React.FC = () => {
  const { suppliers, addSupplier } = useData();
  const { showToast } = useToast();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    category: '',
    contactPerson: '',
    email: '',
    phone: '',
    leadTimeDays: 5,
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    addSupplier({ ...form, rating: 5.0, status: 'Active' });
    showToast('Supplier added', `${form.name} has been added.`, 'success');
    setForm({ name: '', category: '', contactPerson: '', email: '', phone: '', leadTimeDays: 5 });
    setOpen(false);
  };

  return (
    <DashboardLayout
      navItems={ADMIN_NAV_ITEMS}
      pageTitle="Suppliers"
      pageSubtitle="Upstream manufacturing vendors and procurement lead times"
    >
      <div className="mb-5 flex justify-end">
        <button
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-700"
        >
          <Plus className="h-4 w-4" />
          Add Supplier
        </button>
      </div>

      {suppliers.length === 0 ? (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-12 text-center shadow-sm">
          <p className="text-sm text-slate-500">
            No suppliers added yet. Click <strong>Add Supplier</strong> to register a vendor.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {suppliers.map((s) => (
            <div key={s.id} className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900 font-display">{s.name}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{s.category}</p>
                </div>
                <StatusBadge label={s.status} dot />
              </div>
              <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-slate-400 block">Primary Contact</span>
                  <span className="font-semibold text-slate-800">{s.contactPerson}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Lead Time</span>
                  <span className="font-semibold text-slate-800">{s.leadTimeDays} Business Days</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Email</span>
                  <span className="font-medium text-slate-700">{s.email}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Phone</span>
                  <span className="font-medium text-slate-700">{s.phone}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={open} onClose={() => setOpen(false)} title="Add Supplier" maxWidth="max-w-lg">
        <form onSubmit={handleCreate} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              required
              placeholder="Supplier Name *"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
            <input
              required
              placeholder="Category *"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
            <input
              required
              placeholder="Contact Person *"
              value={form.contactPerson}
              onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
            <input
              required
              type="email"
              placeholder="Email *"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
            <input
              required
              placeholder="Phone *"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
            <input
              type="number"
              min={1}
              placeholder="Lead Time (days)"
              value={form.leadTimeDays}
              onChange={(e) => setForm({ ...form, leadTimeDays: Number(e.target.value) })}
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
          </div>
          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Save Supplier
            </button>
          </div>
        </form>
      </Modal>
    </DashboardLayout>
  );
};

export const AdminPriceListsPage: React.FC = () => {
  const { priceLists, addPriceList } = useData();
  const { showToast } = useToast();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    tier: 'Gold' as PriceList['tier'],
    discountPercent: 10,
    effectiveFrom: new Date().toISOString().slice(0, 10),
    productsCount: 0,
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    addPriceList({ ...form, status: 'Active' });
    showToast('Price list created', `${form.name} is now active.`, 'success');
    setOpen(false);
  };

  return (
    <DashboardLayout
      navItems={ADMIN_NAV_ITEMS}
      pageTitle="Price Lists"
      pageSubtitle="Tiered wholesale discount schedules and promotional contracts"
    >
      <div className="mb-5 flex justify-end">
        <button
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-700"
        >
          <Plus className="h-4 w-4" />
          Create Price List
        </button>
      </div>

      <div className="rounded-2xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200/80 text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-6 py-3.5 font-semibold">Price List Name</th>
                <th className="px-4 py-3.5 font-semibold">Tier</th>
                <th className="px-4 py-3.5 font-semibold">Discount</th>
                <th className="px-4 py-3.5 font-semibold">Effective From</th>
                <th className="px-4 py-3.5 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {priceLists.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-sm text-slate-500">
                    No price lists configured yet.
                  </td>
                </tr>
              ) : (
                priceLists.map((pl) => (
                  <tr key={pl.id} className="hover:bg-slate-50/80">
                    <td className="px-6 py-4 font-semibold text-slate-900">{pl.name}</td>
                    <td className="px-4 py-4">
                      <StatusBadge label={pl.tier} />
                    </td>
                    <td className="px-4 py-4 font-semibold text-emerald-600">{pl.discountPercent}% OFF</td>
                    <td className="px-4 py-4 text-xs text-slate-600">{pl.effectiveFrom}</td>
                    <td className="px-4 py-4">
                      <StatusBadge label={pl.status} dot />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={open} onClose={() => setOpen(false)} title="Create Price List" maxWidth="max-w-md">
        <form onSubmit={handleCreate} className="space-y-4">
          <input
            required
            placeholder="Price List Name *"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
          />
          <select
            value={form.tier}
            onChange={(e) => setForm({ ...form, tier: e.target.value as PriceList['tier'] })}
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
          >
            <option value="Platinum">Platinum</option>
            <option value="Gold">Gold</option>
            <option value="Silver">Silver</option>
            <option value="Retail Standard">Retail Standard</option>
          </select>
          <input
            type="number"
            min={0}
            max={90}
            placeholder="Discount %"
            value={form.discountPercent}
            onChange={(e) => setForm({ ...form, discountPercent: Number(e.target.value) })}
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
          />
          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Save Price List
            </button>
          </div>
        </form>
      </Modal>
    </DashboardLayout>
  );
};

export const AdminOrdersPage: React.FC = () => {
  const { orders, updateOrderStatus } = useData();
  const { showToast } = useToast();

  return (
    <DashboardLayout
      navItems={ADMIN_NAV_ITEMS}
      pageTitle="Orders"
      pageSubtitle="Global wholesale order pipeline across all territories"
    >
      <div className="rounded-2xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200/80 text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-6 py-3.5 font-semibold">Order #</th>
                <th className="px-4 py-3.5 font-semibold">Customer</th>
                <th className="px-4 py-3.5 font-semibold">Date</th>
                <th className="px-4 py-3.5 font-semibold">Total</th>
                <th className="px-4 py-3.5 font-semibold">Payment</th>
                <th className="px-4 py-3.5 font-semibold">Fulfillment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-sm text-slate-500">
                    No orders placed yet.
                  </td>
                </tr>
              ) : (
                orders.map((o) => (
                  <tr key={o.id} className="hover:bg-slate-50/80">
                    <td className="px-6 py-4 font-semibold text-slate-900">{o.orderNumber}</td>
                    <td className="px-4 py-4">
                      <p className="font-medium text-slate-800">{o.customerName}</p>
                      <p className="text-xs text-slate-500">
                        {o.customerType} • {o.itemsCount} items
                      </p>
                    </td>
                    <td className="px-4 py-4 text-xs text-slate-600">{o.date}</td>
                    <td className="px-4 py-4 font-semibold text-slate-900">
                      ${o.totalAmount.toLocaleString()}
                    </td>
                    <td className="px-4 py-4">
                      <StatusBadge label={o.paymentStatus} />
                    </td>
                    <td className="px-4 py-4">
                      <select
                        value={o.status}
                        onChange={(e) => {
                          updateOrderStatus(o.id, e.target.value as typeof o.status);
                          showToast('Order updated', `${o.orderNumber} marked as ${e.target.value}.`, 'info');
                        }}
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 focus:border-blue-500 focus:outline-none"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Processing">Processing</option>
                        <option value="Dispatched">Dispatched</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
};

export const AdminInventoryPage: React.FC = () => {
  const { products, stockMovements } = useData();
  return (
    <DashboardLayout
      navItems={ADMIN_NAV_ITEMS}
      pageTitle="Inventory"
      pageSubtitle="Stock levels and recent warehouse movement ledger"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 font-display mb-4">Stock Alerts & Levels</h3>
          {products.length === 0 ? (
            <p className="text-xs text-slate-500 py-8 text-center">No products in inventory yet.</p>
          ) : (
            <div className="space-y-3">
              {products.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between rounded-xl border border-slate-100 p-3"
                >
                  <div>
                    <p className="text-xs font-semibold text-slate-900">{p.name}</p>
                    <p className="text-[11px] text-slate-500">
                      {p.sku} • Reorder at {p.reorderLevel}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-slate-900">{p.stockQty}</p>
                    <StatusBadge label={p.status} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 font-display mb-4">Recent Movements</h3>
          {stockMovements.length === 0 ? (
            <p className="text-xs text-slate-500 py-8 text-center">No stock movements recorded yet.</p>
          ) : (
            <div className="space-y-3">
              {stockMovements.map((m) => (
                <div key={m.id} className="flex items-center justify-between rounded-xl bg-slate-50 p-3">
                  <div>
                    <p className="text-xs font-semibold text-slate-900">{m.productName}</p>
                    <p className="text-[11px] text-slate-500">
                      {m.reference} • {m.warehouse}
                    </p>
                  </div>
                  <div className="text-right">
                    <span
                      className={`text-sm font-bold ${
                        m.quantity >= 0 ? 'text-emerald-600' : 'text-rose-600'
                      }`}
                    >
                      {m.quantity >= 0 ? `+${m.quantity}` : m.quantity}
                    </span>
                    <p className="text-[11px] text-slate-500">{m.type}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export const AdminReportsPage: React.FC = () => {
  const { showToast } = useToast();
  return (
    <DashboardLayout
      navItems={ADMIN_NAV_ITEMS}
      pageTitle="Reports"
      pageSubtitle="Executive revenue analytics and exportable wholesale summaries"
    >
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-base font-bold text-slate-900 font-display">6-Month Trade Performance</h3>
            <p className="text-xs text-slate-500">Consolidated revenue across distribution hubs</p>
          </div>
          <button
            onClick={() => showToast('Report exported', 'Wholesale_Report.csv downloaded.', 'success')}
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
          >
            <Download className="h-4 w-4" />
            Export CSV
          </button>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={REVENUE_CHART_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <Tooltip />
              <Area type="monotone" dataKey="revenue" stroke="#2563eb" fill="#dbeafe" strokeWidth={2.5} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </DashboardLayout>
  );
};

export const AdminSettingsPage: React.FC = () => {
  const { showToast } = useToast();
  const [companyName, setCompanyName] = useState('E26 Trade Global Distribution');
  const [currency, setCurrency] = useState('USD ($)');
  const [autoApprove, setAutoApprove] = useState(true);

  return (
    <DashboardLayout
      navItems={ADMIN_NAV_ITEMS}
      pageTitle="Settings"
      pageSubtitle="Organization profile and billing defaults"
    >
      <div className="max-w-2xl rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm space-y-5">
        <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Sliders className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 font-display">Organization Configuration</h3>
            <p className="text-xs text-slate-500">System preferences</p>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Organization Name
          </label>
          <input
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Default Currency
          </label>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
          >
            <option>USD ($)</option>
            <option>INR (₹)</option>
            <option>EUR (€)</option>
          </select>
        </div>

        <label className="flex items-center justify-between rounded-xl border border-slate-200 p-4 cursor-pointer">
          <div>
            <p className="text-sm font-semibold text-slate-900">Auto-Route Platinum Dealer Orders</p>
            <p className="text-xs text-slate-500">Send orders directly to dispatch queue when credit is clear</p>
          </div>
          <input
            type="checkbox"
            checked={autoApprove}
            onChange={(e) => setAutoApprove(e.target.checked)}
            className="h-4 w-4 rounded text-blue-600"
          />
        </label>

        <div className="pt-2 flex justify-end">
          <button
            onClick={() => showToast('Settings saved', 'System preferences updated.', 'success')}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <CheckCircle2 className="h-4 w-4" />
            Save Preferences
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
};
