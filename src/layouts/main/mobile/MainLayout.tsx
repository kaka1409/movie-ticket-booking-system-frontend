import Header from "./Header";
import BottomNav from "./BottomNav";
import MobileLegalLinks from "./MobileLegalLinks";

export default function MobileMainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <Header />
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col overflow-y-auto pb-15">
        {children}
        <MobileLegalLinks />
      </main>
      <BottomNav />
    </div>
  );
}
