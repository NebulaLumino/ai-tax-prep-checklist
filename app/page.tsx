"use client";

import { useState } from "react";

export default function TaxPrepChecklistPage() {
  const [filingStatus, setFilingStatus] = useState("");
  const [incomeTypes, setIncomeTypes] = useState("");
  const [deductions, setDeductions] = useState("");
  const [priorYear, setPriorYear] = useState("");
  const [state, setState] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!filingStatus.trim()) {
      setError("Please select your filing status.");
      return;
    }
    setLoading(true);
    setError("");
    setOutput("");
    const prompt = `Filing Status: ${filingStatus}
Income Types: ${incomeTypes}
Deductions Claimed: ${deductions}
Prior Year Items: ${priorYear}
State: ${state}`;
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <div className="flex-1 max-w-3xl mx-auto w-full px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(220, 70%, 55%)" }}>
            AI Tax Preparation Checklist Generator
          </h1>
          <p className="text-gray-400">
            Generate tax filing checklists with document lists, deduction tips, and deadline calendars.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Filing Status *</label>
            <select value={filingStatus} onChange={(e) => setFilingStatus(e.target.value)} className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-blue-500 transition-colors">
              <option value="">Select filing status</option>
              <option>Single</option>
              <option>Married Filing Jointly</option>
              <option>Married Filing Separately</option>
              <option>Head of Household</option>
              <option>Qualifying Surviving Spouse</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Income Types</label>
            <textarea value={incomeTypes} onChange={(e) => setIncomeTypes(e.target.value)} placeholder="List all income sources: W-2, 1099, self-employment, investments, rental income..." rows={3} className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors resize-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Deductions Claimed</label>
            <textarea value={deductions} onChange={(e) => setDeductions(e.target.value)} placeholder="Standard or itemized? Mortgage interest, charitable contributions, state taxes..." rows={3} className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors resize-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Prior Year Notable Items</label>
            <textarea value={priorYear} onChange={(e) => setPriorYear(e.target.value)} placeholder="Capital gains, business losses, major life events, crypto transactions..." rows={2} className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors resize-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">State</label>
            <input value={state} onChange={(e) => setState(e.target.value)} placeholder="Primary state of residence" className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors" />
          </div>
          {error && <p className="text-sm" style={{ color: "hsl(220, 70%, 55%)" }}>{error}</p>}
          <button type="submit" disabled={loading}
            className="w-full py-3 px-6 rounded-lg font-semibold text-white transition-all hover:opacity-90 disabled:opacity-50 cursor-pointer"
            style={{ backgroundColor: "hsl(220, 70%, 50%)" }}>
            {loading ? "Generating Tax Checklist..." : "Generate Tax Preparation Checklist"}
          </button>
        </form>

        {output && (
          <div className="mt-8">
            <div className="bg-gray-800 border border-gray-700 rounded-xl p-6">
              <div className="prose prose-invert prose-sm max-w-none text-gray-200 whitespace-pre-wrap">{output}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
