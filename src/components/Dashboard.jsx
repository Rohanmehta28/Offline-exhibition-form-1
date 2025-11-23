import React, { useEffect, useState } from 'react';
import { getAllLeads } from '../db';
import { Download, Table, Search } from 'lucide-react';

const Dashboard = () => {
  const [leads, setLeads] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchLeads = async () => {
      const data = await getAllLeads();
      setLeads(data.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)));
    };
    fetchLeads();
  }, []);

  const exportToCSV = () => {
    if (leads.length === 0) return;

    const headers = ['Company Name', 'Contact Person', 'Email', 'Phone', 'Notes', 'Timestamp'];
    const csvContent = [
      headers.join(','),
      ...leads.map(lead => [
        `"${lead.companyName}"`,
        `"${lead.contactPerson}"`,
        `"${lead.email}"`,
        `"${lead.phone}"`,
        `"${lead.notes.replace(/"/g, '""')}"`,
        `"${lead.timestamp}"`
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `leads_export_${new Date().toISOString().slice(0, 10)}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredLeads = leads.filter(lead =>
    lead.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lead.contactPerson.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white/80 backdrop-blur-xl p-6 md:p-8 rounded-3xl border border-slate-200 shadow-xl h-[80vh] flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-secondary flex items-center gap-2">
          <Table className="text-primary" />
          Collected Leads ({leads.length})
        </h2>
        <button
          onClick={exportToCSV}
          className="bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
        >
          <Download size={18} />
          Export CSV
        </button>
      </div>

      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
        <input
          type="text"
          placeholder="Search leads..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      <div className="flex-grow overflow-auto rounded-xl border border-slate-200">
        <table className="w-full text-left text-sm text-slate-600">
          <thead className="bg-slate-100 text-slate-700 sticky top-0 backdrop-blur-sm">
            <tr>
              <th className="p-4 font-semibold">Company</th>
              <th className="p-4 font-semibold">Contact</th>
              <th className="p-4 font-semibold">Email</th>
              <th className="p-4 font-semibold">Time</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {filteredLeads.length > 0 ? (
              filteredLeads.map((lead, index) => (
                <tr key={index} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 font-medium text-slate-900">{lead.companyName}</td>
                  <td className="p-4">{lead.contactPerson}</td>
                  <td className="p-4">{lead.email}</td>
                  <td className="p-4 text-slate-500">
                    {new Date(lead.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="p-8 text-center text-slate-500">
                  No leads found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
