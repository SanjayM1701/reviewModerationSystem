import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import { InputText } from "primereact/inputtext";
import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../redux/store";
import {
  addProduct,
  editProduct,
  getProduct,
} from "../redux/slices/produceSlice";

const AddDialog = ({
  rowData,
  visible,
  setVisible,
  productData,
  setProductData,
  action,
}: {
  rowData: any;
  visible: boolean;
  setVisible: React.Dispatch<React.SetStateAction<boolean>>;
  productData: {
    productId: string;
    author: string;
    rating: number;
    text: string;
  };
  setProductData: React.Dispatch<
    React.SetStateAction<{
      productId: string;
      author: string;
      rating: number;
      text: string;
    }>
  >;
  action: "" | "add" | "edit";
}) => {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    console.log(productData, "productData");
  }, [productData]);

  const handleSubmit = () => {
    if (action === "add") {
      dispatch(addProduct({ ...productData, status: "pending" })).then(
        (res) => {
          if (res.meta.requestStatus === "fulfilled") {
            dispatch(getProduct({ page: 1, limit: 10 }));
          }
        },
      );
    } else {
      dispatch(editProduct({ ...productData, _id: rowData._id })).then(
        (res) => {
          if (res.meta.requestStatus === "fulfilled") {
            dispatch(getProduct({ page: 1, limit: 10 }));
          }
        },
      );
    }
  };

  const handleChange = (e: any) => {
    const { id, value } = e.target;

    setProductData((prev: any) => ({
      ...prev,
      [id]: value,
    }));
  };

  const Footer = () => {
    return <Button label="Submit" onClick={handleSubmit} />;
  };

  useEffect(() => {
    if (action === "edit") {
      setProductData({
        author: rowData?.author,
        productId: rowData?.productId,
        rating: rowData?.rating,
        text: rowData?.text,
      });
    }
  }, [rowData, action]);

  return (
    <Dialog
      visible={visible}
      style={{ width: "50vw" }}
      onHide={() => setVisible(false)}
      header="Add Product"
      footer={Footer}
    >
      <div className="grid">
        <label htmlFor="productId">Product Id</label>
        <InputText
          value={productData?.productId}
          onChange={handleChange}
          id="productId"
        />
        <label htmlFor="productId">Author</label>
        <InputText
          value={productData?.author}
          onChange={handleChange}
          id="author"
        />
        <label htmlFor="productId">Rating</label>
        <InputText
          value={String(productData?.rating)}
          type="number"
          onChange={handleChange}
          id="rating"
        />
        <label htmlFor="productId">Text</label>
        <InputText
          value={productData?.text}
          onChange={handleChange}
          id="text"
        />
      </div>
    </Dialog>
  );
};

export default AddDialog;
