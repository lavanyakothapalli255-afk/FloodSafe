import { Phone, ArrowRight } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { emergencyContacts } from '@/data/emergencyContacts';

export default function EmergencyContacts() {
  return (
    <div>
      <PageHeader
        title="Emergency Contacts"
        subtitle="One-tap access to critical emergency services. Tap any number to call directly."
        icon={Phone}
        accent="from-red-600 to-red-800"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {emergencyContacts.map((contact, i) => (
            <div
              key={contact.id}
              className={`rounded-2xl border-2 ${contact.border} ${contact.bg} p-6 animate-fade-in-up`}
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className={`w-14 h-14 rounded-2xl ${contact.bg} border ${contact.border} flex items-center justify-center flex-shrink-0`}>
                  <contact.icon className={`w-7 h-7 ${contact.color}`} />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-slate-800 text-lg">{contact.name}</h3>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">{contact.description}</p>
                  <a
                    href={`tel:${contact.number}`}
                    className={`mt-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border ${contact.border} font-bold text-lg ${contact.color} hover:shadow-md transition-all group`}
                  >
                    <Phone className="w-4.5 h-4.5" />
                    {contact.number}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-2xl p-6">
          <h3 className="font-semibold text-blue-800 flex items-center gap-2">
            <Phone className="w-5 h-5" /> Save These Numbers
          </h3>
          <p className="text-sm text-blue-700 mt-2 leading-relaxed">
            Save these emergency numbers in your phone contacts before you need them. During a flood,
            network connectivity may be limited, so having them stored offline can save critical time.
          </p>
        </div>
      </div>
    </div>
  );
}
