import styles from "./Modal.module.css";
import BlogAPI from "../../modules/blog-api/blog-api.js";
import { useRef, useState } from "react";
import { useParams, useOutletContext } from "react-router";
import { Form } from "../Form/Form.jsx";

export function Modal({ label, type, action }) {
  const [errors, setErrors] = useState(null);
  const [jwt, setJwt] = useOutletContext();
  const { postId, commentId } = useParams();

  // Create a reference to the dialog in the DOM
  const dialogRef = useRef(null);

  //Create a refrence to the form in the DOm
  const formRef = useRef(null);

  const openDialog = () => {
    // Reset errors
    setErrors(null);

    // Safely open the dialog if it is defined
    dialogRef.current?.showModal();
  };

  const closeDialog = () => {
    // safely close the dialog if it is defined
    dialogRef.current?.close();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(formRef.current);
    const data = Object.fromEntries(formData);

    const isSuccess = await reducer(action, data);

    if (isSuccess) {
      // Safely reset form and close dialog
      formRef.current?.reset();
      dialogRef.current?.close();
    }
  };

  return (
    <>
      <button onClick={openDialog} className={styles.dialogBtn}>
        {label}
      </button>

      <dialog ref={dialogRef} className={styles.modal}>
        <div className={styles.errors}>
          <ul className={styles.list}>
            {errors?.length > 0 && (
              <div className={styles.errors}>
                <ul className={styles.list}>
                  {errors.map((err, index) => (
                    <li className={styles.error} key={`${err}-${index}`}>
                      {err}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </ul>
        </div>

        <Form
          type={type}
          submit={handleSubmit}
          close={closeDialog}
          ref={formRef}
        />
      </dialog>
    </>
  );
}
