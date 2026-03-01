import MainNavbar from "@/components/layout/main-navbar";

export default function PublicRoute({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="px-4 sm:px-8 md:px-16 lg:px-24">
      <MainNavbar />
      {children}
    </div>
  );
}
