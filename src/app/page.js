import Banner from "../components/Banner";
import HomeProducts from "../components/HomeProducts";

export default async function Home() {
  return (
    <div className="flex flex-col items-center m-4">
      <Banner></Banner>
      <HomeProducts></HomeProducts>
    </div>
  );
}
