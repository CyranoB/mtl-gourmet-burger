import Footer from "@/components/Footer";

export default async function WaitingListLayout({ children }: { children: any }) {
  return (
    <div>
      <main className="min-h-screen mx-auto">{children}</main>

      <div className="h-24" />

      <Footer />
    </div>
  );
}
