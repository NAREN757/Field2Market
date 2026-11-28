import React, { useState, useEffect } from 'react'
import { FileText, Check, X, Eye, MessageSquare } from 'lucide-react'
import DashboardLayout from '../layouts/DashboardLayout'
import Modal from '../components/Modal'
import { useAuth } from '../context/AuthContext'
import { enquiryService } from '../services/dataService'
import { showToast } from '../components/Toast'
import { EmptyState } from '../components/LoadingSpinner'

function statusColor(s) {
  return { pending: 'badge-yellow', accepted: 'badge-green', rejected: 'badge-red', completed: 'badge-green' }[s] || 'badge-gray'
}

export default function FarmerEnquiries() {
  const { user } = useAuth()
  const [enquiries, setEnquiries] = useState([])
  const [viewEnq, setViewEnq] = useState(null)

  const load = () => { if (user) setEnquiries(enquiryService.getByFarmer(user.id)) }
  useEffect(() => { load() }, [user])

  const handleAction = (id, status) => {
    enquiryService.update(id, { status })
    showToast(status === 'accepted' ? 'Enquiry accepted!' : 'Enquiry rejected.', status === 'accepted' ? 'success' : 'info')
    load()
    setViewEnq(null)
  }

  return (
    <DashboardLayout>
      <div className="p-6 max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Buyer Enquiries</h1>
          <p className="text-sm text-gray-500 mt-0.5">{enquiries.length} enquir{enquiries.length !== 1 ? 'ies' : 'y'} received</p>
        </div>

        {enquiries.length === 0 ? (
          <div className="card"><EmptyState icon={FileText} title="No enquiries yet" description="Buyers will send enquiries for your listed crops. They'll appear here." /></div>
        ) : (
          <div className="card overflow-hidden p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-gray-100 bg-gray-50">
                  <tr>
                    {['Buyer', 'Crop', 'Quantity', 'Offered Price', 'Date', 'Status', 'Actions'].map(h => (
                      <th key={h} className="table-header">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {enquiries.map(e => (
                    <tr key={e.id} className="table-row">
                      <td className="table-cell font-medium">{e.buyerName}<div className="text-xs text-gray-400">{e.buyerLocation}</div></td>
                      <td className="table-cell">{e.cropName}</td>
                      <td className="table-cell">{e.quantity} qt</td>
                      <td className="table-cell font-medium text-green-700">₹{e.offeredPrice}/qt</td>
                      <td className="table-cell text-gray-400">{e.createdAt}</td>
                      <td className="table-cell"><span className={statusColor(e.status)}>{e.status}</span></td>
                      <td className="table-cell">
                        <div className="flex gap-1">
                          <button onClick={() => setViewEnq(e)} className="p-1.5 hover:bg-gray-100 rounded-lg" title="View"><Eye size={14} /></button>
                          {e.status === 'pending' && (
                            <>
                              <button onClick={() => handleAction(e.id, 'accepted')} className="p-1.5 hover:bg-green-50 text-green-700 rounded-lg" title="Accept"><Check size={14} /></button>
                              <button onClick={() => handleAction(e.id, 'rejected')} className="p-1.5 hover:bg-red-50 text-red-600 rounded-lg" title="Reject"><X size={14} /></button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <Modal isOpen={!!viewEnq} onClose={() => setViewEnq(null)} title="Enquiry Details">
          {viewEnq && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3 text-sm">
                {[['Buyer', viewEnq.buyerName], ['Location', viewEnq.buyerLocation], ['Crop', viewEnq.cropName], ['Quantity', `${viewEnq.quantity} quintals`], ['Offered Price', `₹${viewEnq.offeredPrice}/quintal`], ['Total Value', `₹${(viewEnq.quantity * viewEnq.offeredPrice).toLocaleString()}`], ['Date', viewEnq.createdAt], ['Status', viewEnq.status]].map(([k, v]) => (
                  <div key={k}><p className="text-gray-400 text-xs">{k}</p><p className="font-medium text-gray-900">{v}</p></div>
                ))}
              </div>
              {viewEnq.message && (
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-400 mb-1 flex items-center gap-1"><MessageSquare size={12} /> Message from buyer</p>
                  <p className="text-sm text-gray-700">{viewEnq.message}</p>
                </div>
              )}
              {viewEnq.status === 'pending' && (
                <div className="flex gap-3 pt-2">
                  <button onClick={() => handleAction(viewEnq.id, 'accepted')} className="btn-primary flex-1 justify-center"><Check size={15} /> Accept</button>
                  <button onClick={() => handleAction(viewEnq.id, 'rejected')} className="btn-danger flex-1 justify-center"><X size={15} /> Reject</button>
                </div>
              )}
            </div>
          )}
        </Modal>
      </div>
    </DashboardLayout>
  )
}
