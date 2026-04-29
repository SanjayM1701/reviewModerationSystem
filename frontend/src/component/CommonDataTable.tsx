import { DataTable } from "primereact/datatable";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../redux/store";
import { Column } from "primereact/column";
import { Button } from "primereact/button";
import AddDialog from "./AddDialog";
import { useState } from "react";
import { editProduct, getProduct } from "../redux/slices/produceSlice";

const CommonDataTable = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [productData, setProductData] = useState({
    productId: "",
    author: "",
    rating: 0,
    text: "",
  });
  const [action, setAction] = useState<"add" | "edit" | "">("");

  const handleEdit = (rowData: any) => {
    setAction("edit");
    setRowData(rowData);
    setVisible(true);
  };

  const handleStatusUpdate = (rowData: any) => {
    dispatch(
      editProduct({
        author: rowData?.author,
        productId: rowData?.productId,
        rating: rowData?.rating,
        text: rowData?.text,
        _id: rowData._id,
        status: "approved",
      }),
    ).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        dispatch(getProduct({ page: 1, limit: 10 }));
      }
    });
  };

  const handleStatusUpdateToReject = (rowData: any) => {
    dispatch(
      editProduct({
        author: rowData?.author,
        productId: rowData?.productId,
        rating: rowData?.rating,
        text: rowData?.text,
        _id: rowData._id,
        status: "rejected",
      }),
    ).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        dispatch(getProduct({ page: 1, limit: 10 }));
      }
    });
  };

  const ActionBody = (rowData: any) => {
    return (
      <div className="flex items-center justify-center gap-2">
        <div className="pi pi-pencil" onClick={() => handleEdit(rowData)}></div>
      </div>
    );
  };

  const PendingBody = (rowData: any) => {
    return (
      <div className="flex items-center justify-center gap-2">
        <div>{rowData?.status}</div>
        {rowData?.status === "pending" ? (
          <>
            <i
              title="Approve the Product"
              className="pi pi-check-circle"
              onClick={() => handleStatusUpdate(rowData)}
            ></i>
            <i
              title="Reject the Product"
              className="pi pi-times-circle"
              onClick={() => handleStatusUpdateToReject(rowData)}
            ></i>
          </>
        ) : null}
      </div>
    );
  };

  const columns = [
    {
      field: "author",
      header: "Author",
      sortable: true,
    },
    {
      field: "rating",
      header: "Rating",
      sortable: true,
    },
    {
      field: "text",
      header: "Short Review Text",
      sortable: true,
    },
    {
      field: "risk_score",
      header: "Risk Score",
      sortable: true,
    },
    {
      field: "status",
      header: "Status",
      sortable: true,
      body: PendingBody,
    },
    {
      field: "action",
      header: "Action",
      sortable: false,
      body: ActionBody,
    },
  ];
  const [visible, setVisible] = useState<boolean>(false);
  const [rowData, setRowData] = useState();
  const { product } = useSelector((state: RootState) => state.productReducer);

  return (
    <div>
      <div className="flex item-center justify-end p-2">
        <Button
          label="Add"
          onClick={() => {
            setAction("add");
            setVisible(true);
          }}
        />
      </div>
      <DataTable value={product}>
        {columns?.map((item) => (
          <Column
            key={item.field}
            field={item.field}
            header={item.header}
            sortable={item.sortable}
            body={item.body}
          />
        ))}
      </DataTable>
      {visible && (
        <AddDialog
          rowData={rowData}
          setVisible={setVisible}
          visible={visible}
          productData={productData}
          setProductData={setProductData}
          action={action}
        />
      )}
    </div>
  );
};

export default CommonDataTable;
