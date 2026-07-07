"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object({
  name: yup
    .string()
    .required("Le nom est obligatoire")
    .min(4, "Le nom doit contenir au moins 4 caractères"),

  email: yup
    .string()
    .required("L'email est obligatoire")
    .email("Email invalide"),

  telephone: yup
    .string()
    .required("Le téléphone est obligatoire")
    .matches(/^[0-9]{8}$/, "Le téléphone doit contenir exactement 8 chiffres"),

  message: yup
    .string()
    .required("Le message est obligatoire")
    .max(30, "Le message ne doit pas dépasser 30 caractères"),
});


export default function ContactForm() {

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });


  const onSubmit = (data) => {
    alert("Message envoyé avec succès !");
    console.log(data);
  };


  return (
    <section className="max-w-5xl mx-auto p-6 grid md:grid-cols-2 gap-8">

      {/* Informations contact */}
      <div className="bg-blue-600 text-white rounded-xl p-6">

        <img
          src="/images/contact.jpg"
          alt="Contact"
          className="w-full h-48 object-cover rounded-lg mb-5"
        />

        <h2 className="text-3xl font-bold mb-4">
          Contactez LocaTunisie
        </h2>

        <p className="mb-2">
          📍 Adresse : Avenue Habib Bourguiba, Tunis
        </p>

        <p className="mb-2">
          📞 Téléphone : 22 333 444
        </p>

        <p>
          ✉️ Email : contact@locatunisie.com
        </p>

      </div>


      {/* Formulaire */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white shadow-xl rounded-xl p-6"
      >

        <h2 className="text-2xl font-bold text-slate-800 mb-5">
          Envoyer un message
        </h2>


        {/* Nom */}
        <input
          type="text"
          placeholder="Nom"
          {...register("name")}
          className="w-full border p-3 rounded-lg mb-2"
        />

        <p className="text-red-500 text-sm">
          {errors.name?.message}
        </p>


        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          {...register("email")}
          className="w-full border p-3 rounded-lg mb-2"
        />

        <p className="text-red-500 text-sm">
          {errors.email?.message}
        </p>


        {/* Téléphone */}
        <input
          type="text"
          placeholder="Téléphone"
          {...register("telephone")}
          className="w-full border p-3 rounded-lg mb-2"
        />

        <p className="text-red-500 text-sm">
          {errors.telephone?.message}
        </p>


        {/* Message */}
        <textarea
          placeholder="Votre message"
          {...register("message")}
          className="w-full border p-3 rounded-lg mb-2"
        />

        <p className="text-red-500 text-sm">
          {errors.message?.message}
        </p>


        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition mt-4"
        >
          Envoyer
        </button>

      </form>

    </section>
  );
}