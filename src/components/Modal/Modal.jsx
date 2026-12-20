import styles from "./Modal.module.css";
import BlogAPI from "../../modules/blog-api/blog-api.js";
import LocalStorage from "../../modules/storage/local-storage.js";
import { useRef, useState } from "react";
import { useParams, useOutletContext } from "react-router";
import { Form } from "../Form/Form.jsx";

// NOTE: type must be either post_comment, update_comment, signup, or login
// AND action must be an object { type: "action" }

export function Modal({ commentId, label, type, action }) {
  const [errors, setErrors] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const { jwt } = useOutletContext();
  const { postId } = useParams();

  // Create a reference to the dialog in the DOM
  const dialogRef = useRef(null);

  //Create a refrence to the form in the DOm
  const formRef = useRef(null);

  // Returns true if successful, false if there were errors
  async function reducer(action, data) {
    // Reset errors
    setErrors(null);

    switch (action.type) {
      case "post_comment": {
        const result = await BlogAPI.postComment(data, postId, jwt);
        if (result) {
          setErrors(result);
          return false;
        }
        return true;
      }
      case "update_comment": {
        const result = await BlogAPI.updateComment(data, commentId, jwt);
        if (result) {
          setErrors(result);
          return false;
        }
        return true;
      }
      case "signup": {
        const result = await BlogAPI.signup(data);
        if (result) {
          setErrors(result);
          return false;
        }
        return true;
      }
      case "login": {
        const result = await BlogAPI.login(data);
        if (result.errors) {
          setErrors(result.errors);
          return false;
        }
        LocalStorage.addToLocal("jwt", result.accessToken);
        return true;
      }
      default: {
        throw new Error(`Unknown action: ${action.type}`);
      }
    }
  }

  const openDialog = () => {
    // Reset errors
    setErrors(null);

    // Safely open the dialog if it is defined
    dialogRef.current?.showModal();

    // Set to true if false
    if (!isOpen) setIsOpen(true);
  };

  const closeDialog = () => {
    // safely close the dialog if it is defined
    dialogRef.current?.close();

    // Set to false if true
    if (isOpen) setIsOpen(false);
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

      // Set false if true
      if (isOpen) setIsOpen(false);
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
                  {errors.map((err) => (
                    <li className={styles.error} key={`${err}`}>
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
