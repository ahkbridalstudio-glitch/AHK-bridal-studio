import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ShoppingBag, Truck, X } from 'lucide-react';
import { TrousseauItem } from '../types/bridal';
import { getCodFeeDetails } from '../utils/codPricing';

interface AddToBagDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: TrousseauItem[];
  recentItemId: string | null;
}

const money = (amount: number) => `PKR ${Number(amount || 0).toLocaleString()}`;

export function AddToBagDrawer({ isOpen, onClose, items, recentItemId }: AddToBagDrawerProps) {
  const recentItem = items.find((item) => item.id === recentItemId);
  const subtotal = items.reduce((sum, item) => sum + item.pricePKR * item.quantity, 0);
  const karachiCOD = getCodFeeDetails('Karachi');
  const otherCityCOD = getCodFeeDetails('Lahore');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => event.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !recentItem) return null;

  return (
    <div className="fixed inset-0 z-[80]" role="presentation">
      <button className="absolute inset-0 h-full w-full bg-black/45 backdrop-blur-[2px]" onClick={onClose} aria-label="Close bag confirmation" />
      <aside role="dialog" aria-modal="true" aria-labelledby="bag-drawer-title" className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-[#E8DCCB] bg-[#FAF8F5] shadow-2xl animate-in slide-in-from-right duration-300">
        <header className="flex items-center justify-between border-b border-[#E8DCCB] bg-white px-5 py-5 sm:px-7">
          <div>
            <p className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[.22em] text-[#997A3D]"><CheckCircle2 size={15}/> Added to your bag</p>
            <h2 id="bag-drawer-title" className="mt-1 font-serif text-2xl text-[#360810]">A beautiful choice</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close bag confirmation" className="rounded-full border border-[#E8DCCB] p-2 text-[#4A0E17] hover:bg-[#F7F2EC]"><X size={18}/></button>
        </header>

        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">
          <article className="flex gap-4 rounded-xl border border-[#E8DCCB] bg-white p-3 shadow-sm">
            <div className="h-28 w-20 shrink-0 overflow-hidden rounded-lg bg-[#EFE7DE]">
              {recentItem.image && <img src={recentItem.image} alt={recentItem.title} className="h-full w-full object-cover object-top"/>}
            </div>
            <div className="min-w-0 flex-1 py-1">
              <p className="text-[10px] uppercase tracking-[.18em] text-[#997A3D]">AHK Bridal Studio</p>
              <h3 className="mt-1 font-serif text-lg leading-tight text-[#360810]">{recentItem.title}</h3>
              <p className="mt-2 text-xs text-[#78655E]">{recentItem.size && `Size ${recentItem.size}`} {recentItem.color && ` · ${recentItem.color}`}</p>
              <p className="mt-3 text-xs text-[#78655E]">Quantity: {recentItem.quantity}</p>
              <p className="mt-1 font-mono text-sm font-semibold text-[#4A0E17]">{money(recentItem.pricePKR)}</p>
            </div>
          </article>

          <section className="mt-7 rounded-xl border border-[#E8DCCB] bg-white p-4">
            <div className="flex items-center gap-2 font-serif text-lg text-[#360810]"><ShoppingBag size={17} className="text-[#997A3D]"/> Your bag summary</div>
            <div className="mt-4 flex justify-between border-t border-[#F0E7DD] pt-4 text-sm"><span>Subtotal · {items.reduce((count, item) => count + item.quantity, 0)} pieces</span><b>{money(subtotal)}</b></div>
            <p className="mt-2 text-xs leading-5 text-[#78655E]">Delivery and COD are calculated at checkout using your delivery city.</p>
          </section>

          <section className="mt-4 rounded-xl border border-[#E8DCCB] bg-[#F7F2EC] p-4">
            <div className="flex items-center gap-2 font-medium text-[#360810]"><Truck size={17} className="text-[#997A3D]"/> Cash on Delivery</div>
            <div className="mt-3 space-y-2 text-xs text-[#68554E]">
              <p className="flex justify-between"><span>Karachi</span><b>{karachiCOD.displayText}</b></p>
              <p className="flex justify-between"><span>Outside Karachi</span><b>{otherCityCOD.displayText}</b></p>
            </div>
          </section>
        </div>

        <footer className="space-y-3 border-t border-[#E8DCCB] bg-white px-5 py-5 sm:px-7">
          <Link to="/cart" onClick={onClose} className="block rounded bg-[#4A0E17] px-5 py-3 text-center text-sm font-medium text-white transition-colors hover:bg-[#360810]">View My Bag</Link>
          <button type="button" onClick={onClose} className="w-full rounded border border-[#D5C2AD] px-5 py-3 text-sm font-medium text-[#4A0E17] hover:bg-[#F7F2EC]">Continue Shopping</button>
        </footer>
      </aside>
    </div>
  );
}
