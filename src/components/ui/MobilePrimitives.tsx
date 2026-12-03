import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  FileText,
  Landmark,
  Smartphone,
  Terminal,
  X,
} from 'lucide-react';
import { PurchaseOrder } from '../../types/app';
import { useApp } from '../../context/AppContext';
import { resolveImagePath } from '../../utils/imagePath';

export function TopAppBar({
  title,
  subtitle,
  onBack,
  rightAction,
  tone = 'light',
}: {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  rightAction?: React.ReactNode;
  tone?: 'light' | 'navy';
}) {
  const isNavy = tone === 'navy';
  return (
    <header
      className={`sticky top-0 z-30 h-14 shrink-0 px-3 flex items-center justify-between gap-2 border-b ${
        isNavy
          ? 'bg-[#0D4F83] border-[#1A629B] text-white'
          : 'bg-white/95 backdrop-blur-md border-[#DCEAF4] text-[#0D4F83]'
      }`}
    >
      <div className="flex items-center gap-1.5 min-w-0 flex-1">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label="Go back"
            className={`min-h-[42px] min-w-[42px] -ml-1 flex items-center justify-center rounded-xl active:scale-95 transition shrink-0 ${
              isNavy ? 'text-white hover:bg-white/15' : 'text-[#0D4F83] hover:bg-[#EAF5FC]'
            }`}
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        )}
        <div className="min-w-0 flex-1">
          <h1
            className={`text-base font-bold truncate tracking-tight leading-tight ${
              isNavy ? 'text-white' : 'text-[#0D4F83]'
            }`}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              className={`text-[11px] truncate leading-tight ${
                isNavy ? 'text-[#CBE7FA]' : 'text-[#47647B]'
              }`}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>
      {rightAction && <div className="shrink-0 flex items-center gap-1">{rightAction}</div>}
    </header>
  );
}

export function MediaCover({
  src,
  alt,
  className = 'w-full h-44 object-cover',
  fallbackTitle,
}: {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`${className} bg-gradient-to-br from-[#EAF5FC] via-[#DCEFFA] to-[#D1FAE5] flex flex-col items-center justify-center p-4 text-center`}
      >
        <FileText className="w-8 h-8 text-[#1679B9] mb-1.5" />
        {fallbackTitle && (
          <span className="text-xs font-semibold text-[#0D4F83] line-clamp-2">{fallbackTitle}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={resolveImagePath(src)}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Confirm',
  destructive = false,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  destructive?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 bg-[#0A2540]/45 backdrop-blur-xs flex items-end justify-center">
      <div className="w-full bg-white rounded-t-3xl p-5 shadow-xl border-t border-[#DCEAF4] animate-screen-in">
        <h3 className="text-lg font-bold text-[#0D4F83]">{title}</h3>
        <p className="text-sm text-[#47647B] mt-2 leading-relaxed">{message}</p>
        <div className="mt-5 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[44px] px-4 rounded-xl border border-[#DCEAF4] text-sm font-semibold text-[#3D5B73] hover:bg-[#F1F8FD]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`min-h-[44px] px-5 rounded-xl text-sm font-semibold text-white transition ${
              destructive ? 'bg-[#C83232] hover:bg-[#A62424]' : 'bg-[#1679B9] hover:bg-[#0D4F83]'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export function CheckoutSheet({
  item,
  onClose,
  onSuccess,
}: {
  item: { id: string; title: string; type: 'Course' | 'eBook'; amount: number } | null;
  onClose: () => void;
  onSuccess: (order: PurchaseOrder) => void;
}) {
  const { currentPatient, completeSimulatedPurchase } = useApp();
  const [method, setMethod] = useState<PurchaseOrder['paymentMethod']>('UPI (Demo)');
  const [processing, setProcessing] = useState(false);

  if (!item) return null;

  const handlePay = () => {
    setProcessing(true);
    window.setTimeout(() => {
      const order = completeSimulatedPurchase(item, method);
      setProcessing(false);
      if (order) {
        onSuccess(order);
      }
    }, 650);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0A2540]/50 backdrop-blur-xs flex items-end justify-center">
      <div className="w-full bg-white rounded-t-3xl p-5 shadow-2xl border-t border-[#DCEAF4] max-h-[88%] overflow-y-auto animate-screen-in">
        <div className="w-10 h-1.5 bg-[#DCEAF4] rounded-full mx-auto mb-3" />
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#EDF4F9]">
          <div>
            <p className="text-xs font-semibold text-[#059669]">Simulated Demo Checkout</p>
            <h3 className="text-lg font-bold text-[#0D4F83]">Order Summary</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#47647B] hover:bg-[#F1F8FD]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 space-y-3">
          <div className="p-3.5 rounded-2xl bg-[#F1F8FD] border border-[#DCEAF4]">
            <p className="text-xs text-[#47647B]">{item.type}</p>
            <p className="text-base font-bold text-[#0D4F83] mt-0.5">{item.title}</p>
            <div className="mt-2 pt-2 border-t border-[#DCEAF4] flex items-center justify-between text-sm">
              <span className="text-[#47647B]">Patient</span>
              <span className="font-semibold text-[#102A43]">
                {currentPatient?.fullName} ({currentPatient?.uid})
              </span>
            </div>
            <div className="mt-1.5 flex items-center justify-between text-base">
              <span className="font-semibold text-[#102A43]">Total Payable</span>
              <span className="font-bold text-[#1679B9] tabular-nums">
                ₹{item.amount.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-[#47647B] mb-2">
              Select Simulated Payment Method
            </p>
            <div className="space-y-2">
              {(
                [
                  { id: 'UPI (Demo)', icon: Smartphone, hint: 'Instant simulated UPI confirmation' },
                  {
                    id: 'Debit / Credit Card (Demo)',
                    icon: CreditCard,
                    hint: 'Test card authorization flow',
                  },
                  { id: 'NetBanking (Demo)', icon: Landmark, hint: 'Simulated bank transfer' },
                ] as const
              ).map((opt) => {
                const Icon = opt.icon;
                const active = method === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setMethod(opt.id)}
                    className={`w-full min-h-[52px] px-3.5 py-2.5 rounded-xl border text-left flex items-center gap-3 transition ${
                      active
                        ? 'border-[#1679B9] bg-[#EAF5FC]'
                        : 'border-[#DCEAF4] bg-white hover:bg-[#F8FCFF]'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${active ? 'text-[#1679B9]' : 'text-[#47647B]'}`} />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#102A43]">{opt.id}</p>
                      <p className="text-xs text-[#47647B]">{opt.hint}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-xs text-[#065F46] leading-relaxed">
            No real money is charged. Completing this simulated checkout immediately unlocks access
            and saves an invoice to your Purchase History.
          </div>

          <button
            type="button"
            disabled={processing}
            onClick={handlePay}
            className="w-full min-h-[48px] rounded-xl bg-[#1679B9] hover:bg-[#0D4F83] disabled:opacity-60 text-white font-semibold text-sm flex items-center justify-center gap-2 transition"
          >
            {processing
              ? 'Processing Simulated Payment…'
              : `Complete Demo Payment · ₹${item.amount.toLocaleString('en-IN')}`}
          </button>
        </div>
      </div>
    </div>
  );
}

export function InvoiceModal({
  order,
  onClose,
}: {
  order: PurchaseOrder | null;
  onClose: () => void;
}) {
  if (!order) return null;
  return (
    <div className="fixed inset-0 z-50 bg-[#0A2540]/50 backdrop-blur-xs flex items-end justify-center">
      <div className="w-full bg-white rounded-t-3xl p-5 shadow-2xl border-t border-[#DCEAF4] animate-screen-in">
        <div className="flex items-center justify-between pb-3 border-b border-[#EDF4F9]">
          <div className="flex items-center gap-2 text-[#059669]">
            <CheckCircle2 className="w-5 h-5" />
            <span className="text-sm font-bold">Payment Receipt (Simulated)</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close invoice"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#47647B]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 space-y-2.5 text-sm">
          <div className="flex justify-between">
            <span className="text-[#47647B]">Invoice / Order ID</span>
            <span className="font-mono font-semibold text-[#0D4F83] tabular-nums">{order.id}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#47647B]">Date</span>
            <span className="text-[#102A43] tabular-nums">
              {new Date(order.createdAt).toLocaleString('en-IN')}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#47647B]">Patient</span>
            <span className="text-[#102A43] font-medium">
              {order.patientName} · {order.uid}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#47647B]">Item</span>
            <span className="text-[#102A43] font-semibold text-right max-w-[60%]">
              {order.itemTitle} ({order.itemType})
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#47647B]">Method</span>
            <span className="text-[#102A43]">{order.paymentMethod}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#47647B]">Status</span>
            <span className="font-semibold text-[#059669]">{order.status}</span>
          </div>
          <div className="pt-3 border-t border-[#DCEAF4] flex justify-between text-base font-bold">
            <span className="text-[#0D4F83]">Amount Paid</span>
            <span className="text-[#1679B9] tabular-nums">
              ₹{order.amount.toLocaleString('en-IN')}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-5 w-full min-h-[46px] rounded-xl bg-[#1679B9] text-white font-semibold text-sm hover:bg-[#0D4F83]"
        >
          Done
        </button>
      </div>
    </div>
  );
}

export function AndroidExpoGuideModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 bg-[#0A2540]/55 backdrop-blur-xs flex items-end justify-center">
      <div className="w-full bg-white rounded-t-3xl p-5 shadow-2xl border-t border-[#DCEAF4] max-h-[88%] overflow-y-auto animate-screen-in">
        <div className="flex items-center justify-between pb-3 border-b border-[#EDF4F9]">
          <div className="flex items-center gap-2 text-[#0D4F83]">
            <Terminal className="w-5 h-5 text-[#1679B9]" />
            <h3 className="text-base font-bold">React Native Expo & Android APK Source</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close guide"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#47647B]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-sm text-[#3D5B73]">
          <p className="leading-relaxed">
            The standalone React Native + Expo Router + React Native Paper + AsyncStorage Android
            project is included in the repository folder <code className="font-mono text-[#0D4F83]">expo-android-app/</code>.
          </p>
          <div className="p-3.5 rounded-xl bg-[#F1F8FD] border border-[#DCEAF4] font-mono text-xs text-[#0D4F83] space-y-1.5 overflow-x-auto">
            <div>cd expo-android-app</div>
            <div>npm install</div>
            <div>npx expo start --android</div>
            <div># Build installable Android APK via Expo EAS:</div>
            <div>npx eas-cli build -p android --profile preview</div>
          </div>
          <p className="text-xs text-[#47647B] leading-relaxed">
            Note: This browser sandbox hosts the interactive mobile preview on port 3000 without an
            Android SDK or Expo EAS login session, so run the EAS command above in your terminal to
            generate and download the signed <code className="font-mono">.apk</code> file onto any
            Android phone.
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-5 w-full min-h-[46px] rounded-xl bg-[#1679B9] text-white font-semibold text-sm"
        >
          Close
        </button>
      </div>
    </div>
  );
}
