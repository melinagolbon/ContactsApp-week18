import { v4 } from "uuid";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { emptyContact } from "../../constants/form";
import { contactSchema } from "../../validation/contactSchema";
import { ACTIONS } from "../../context/contactsReducer";
import { useContactsState, useContactsDispatch } from "../../hooks/useContacts";
import ContactForm from "./ContactForm";

function AddContacts() {
  const { showForm, editingId, contacts } = useContactsState();
  if (!showForm && !editingId) return null;

  const editingContact = contacts.find((c) => c.id === editingId);
  return (
    <AddContactsForm
      key={editingId ?? "new"}
      initialContact={editingContact ?? emptyContact}
      isEditing={Boolean(editingContact)}
    />
  );
}

function AddContactsForm({ initialContact, isEditing }) {
  const dispatch = useContactsDispatch();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(contactSchema),
    defaultValues: initialContact,
  });

  // handleSubmit فقط وقتی اجرا می‌شود که schema معتبر باشد.
  const onSubmit = (data) => {
    if (isEditing) {
      dispatch({
        type: ACTIONS.UPDATE_CONTACT,
        payload: { ...data, id: initialContact.id },
      });
      dispatch({ type: ACTIONS.SHOW_ALERT, payload: "کاربر ویرایش شد." });
    } else {
      dispatch({ type: ACTIONS.ADD_CONTACT, payload: { ...data, id: v4() } });
      dispatch({ type: ACTIONS.SHOW_ALERT, payload: "کاربر جدید اضافه شد." });
    }
  };

  return (
    <ContactForm
      isEditing={isEditing}
      register={register}
      errors={errors}
      onSubmit={handleSubmit(onSubmit)}
      closeFormHandler={() => dispatch({ type: ACTIONS.CLOSE_FORM })}
    />
  );
}

export default AddContacts;
