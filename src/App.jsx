import menuData from "./data";
import Title from "./components/Title";
import Menu from "./components/Menu";
import { useState } from "react";
import Categories from "./components/Categories";

const allCategories = [
  "all",
  ...new Set(menuData.map((item) => item.category)),
];

const App = () => {
  const [menu, setMenu] = useState(menuData);
  const [categories, setCategories] = useState(allCategories);

  const filterItems = (category) => {
    if (category === "all") {
      setMenu(menuData);
      return;
    }
    const newMenu = menuData.filter((item) => item.category === category);
    setMenu(newMenu);
  };

  return (
    <main>
      <section className="menu">
        <Title text="Our Menu" />
        <Categories categories={categories} filterItems={filterItems} />
        <Menu menu={menu} />
      </section>
    </main>
  );
};
export default App;
