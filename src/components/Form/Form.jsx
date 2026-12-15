import styles from "./Form.modules.css";

// NOTE: type and action can be either post_comment, update_comment, signup, or login

export function Form({ type, submit, close, ref }) {
  const forms = {
    post_comment: <Post submit={submit} close={close} ref={ref} />,
    update_comment: <Update submit={submit} close={close} ref={ref} />,
    signup: <Signup submit={submit} close={close} ref={ref} />,
    login: <Login submit={submit} close={close} ref={ref} />,
  };

  return <>{forms[type] || <p>Error: Could not find form.</p>}</>;
}

function Post({ submit, close, ref }) {
  return (
    <>
      <form ref={ref} noValidate={true}>
        <legend>Enter Comment</legend>

        <div className={styles.group}>
          <textarea
            id="content"
            name="content"
            rows={10}
            cols={10}
            placeholder="Write your comment here."
          ></textarea>
        </div>

        <div className={styles.buttons}>
          <button type="button" onClick={close}>
            Cancel
          </button>
          <button type="submit" onClick={submit}>
            Submit
          </button>
        </div>
      </form>
    </>
  );
}

function Update({ submit, close, ref }) {
  return (
    <>
      <form ref={ref} noValidate={true}>
        <legend>Update Comment</legend>

        <div className={styles.group}>
          <textarea
            id="content"
            name="content"
            rows={10}
            cols={10}
            placeholder="Write your updated comment here."
          ></textarea>
        </div>

        <div className={styles.buttons}>
          <button type="button" onClick={close}>
            Cancel
          </button>
          <button type="submit" onClick={submit}>
            Submit
          </button>
        </div>
      </form>
    </>
  );
}

function Signup({ submit, close, ref }) {
  return (
    <>
      <form ref={ref} noValidate={true}>
        <legend>Enter Information Below</legend>

        <div className={styles.group}>
          <label htmlFor="username">Username:</label>
          <input type="text" id="username" name="username"></input>
        </div>

        <div className={styles.group}>
          <label htmlFor="password">Password:</label>
          <input type="password" id="password" name="password"></input>
        </div>

        <div className={styles.group}>
          <label htmlFor="confirm">Confirm Password:</label>
          <input type="password" id="confirm" name="confirm"></input>
        </div>

        <div className={styles.buttons}>
          <button type="button" onClick={close}>
            Cancel
          </button>
          <button type="submit" onClick={submit}>
            Submit
          </button>
        </div>
      </form>
    </>
  );
}

function Login({ submit, close, ref }) {
  return (
    <>
      <form ref={ref} noValidate={true}>
        <legend>Enter Information Below</legend>

        <div className={styles.group}>
          <label htmlFor="username">Username:</label>
          <input type="text" id="username" name="username"></input>
        </div>

        <div className={styles.group}>
          <label htmlFor="password">Password:</label>
          <input type="password" id="password" name="password"></input>
        </div>

        <div className={styles.buttons}>
          <button type="button" onClick={close}>
            Cancel
          </button>
          <button type="submit" onClick={submit}>
            Submit
          </button>
        </div>
      </form>
    </>
  );
}
