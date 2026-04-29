import { useEffect } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "./redux/store";
import { getProduct } from "./redux/slices/produceSlice";
import CommonDataTable from "./component/CommonDataTable";

const App = () => {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(getProduct({ page: 1, limit: 14 }));
  }, [dispatch]);

  return (
    <div>
      <CommonDataTable />
    </div>
  );
};

export default App;
