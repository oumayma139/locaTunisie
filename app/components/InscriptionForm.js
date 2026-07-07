"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";


const schema = yup.object({
  nom: yup
    .string()
    .required("Le nom est obligatoire")
    .min(5, "Le nom doit contenir au moins 5 caractères"),

  telephone: yup
    .string()
    .required("Le téléphone est obligatoire")
    .matches(/^[0-9]{8}$/, "Le téléphone doit contenir exactement 8 chiffres"),

  password: yup
    .string()
    .required("Le mot de passe est obligatoire")
    .min(6, "Le mot de passe doit contenir au moins 6 caractères"),

  confirmPassword: yup
    .string()
    .required("La confirmation est obligatoire")
    .oneOf(
      [yup.ref("password")],
      "Les mots de passe doivent être identiques"
    ),

  conditions: yup
    .boolean()
    .oneOf([true], "Vous devez accepter les conditions"),
});


export default function InscriptionForm() {

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });


  const onSubmit = (data) => {
    alert("Inscription réussie !");
    console.log(data);
  };


  return (
    <section className="max-w-md mx-auto bg-white shadow-xl rounded-xl p-6">

      <h1 className="text-3xl font-itim text-center text-slate-800 mb-6">
        Inscription
      </h1>


      <form onSubmit={handleSubmit(onSubmit)}>


        {/* Nom */}
        <input
          type="text"
          placeholder="Nom"
          {...register("nom")}
          className="w-full border p-3 rounded-lg mb-2"
        />

        <p className="text-red-500 text-sm mb-3">
          {errors.nom?.message}
        </p>


        {/* Téléphone */}
        <input
          type="text"
          placeholder="Téléphone"
          {...register("telephone")}
          className="w-full border p-3 rounded-lg mb-2"
        />

        <p className="text-red-500 text-sm mb-3">
          {errors.telephone?.message}
        </p>


        {/* Mot de passe */}
        <input
          type="password"
          placeholder="Mot de passe"
          {...register("password")}
          className="w-full border p-3 rounded-lg mb-2"
        />

        <p className="text-red-500 text-sm mb-3">
          {errors.password?.message}
        </p>


        {/* Confirmation */}
        <input
          type="password"
          placeholder="Confirmer le mot de passe"
          {...register("confirmPassword")}
          className="w-full border p-3 rounded-lg mb-2"
        />

        <p className="text-red-500 text-sm mb-3">
          {errors.confirmPassword?.message}
        </p>


        {/* Conditions */}
        <div className="flex items-center gap-2 mb-3">
          <input
            type="checkbox"
            {...register("conditions")}
          />

          <label>
            J’accepte les conditions
          </label>
        </div>

        <p className="text-red-500 text-sm mb-3">
          {errors.conditions?.message}
        </p>


        {/* Bouton */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
        >
          S'inscrire
        </button>


      </form>

    </section>
  );
}