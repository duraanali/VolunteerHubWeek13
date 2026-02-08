import { useForm } from "react-hook-form";
import axios from "axios";
import { formSchema } from "../schema/registerSchema";
import { zodResolver } from "@hookform/resolvers/zod";

function RegisterForm() {
  // Setup the react hook form

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({ 
    defaultValues: { name: "", email: "", phone: "" },
    resolver: zodResolver(formSchema)
  });

  const onSend = async (data) => {
    
    // use axios to send data to the server to add the new volunteer
    // GET, POST, DELETE, UPDATE

    try {

        await axios.post("http://localhost:3002/api/volunteers", data, {
             headers: {
                 "Content-Type": "application/json",
            },
        })


        reset()

    } catch (error) {
        console.log(error)
    }

 
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6 md:p-8 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Volunteer Registration
      </h2>
      <form className="space-y-6" onSubmit={handleSubmit(onSend)}>
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Full Name *
          </label>
          <input
            type="text"
            id="name"
            {...register("name")}
            className="w-full p-2 border border-gray-300 rounded-md"
            placeholder="Your Name here"
          />
            {errors.name && (
            <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Your Email *
          </label>
          <input
            type="email"
            id="email"
            {...register("email")}
            className="w-full p-2 border border-gray-300 rounded-md"
            placeholder="Your Email here"
          />
             {errors.email && (
            <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>
        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Your Phone *
          </label>
          <input
            type="tel"
            id="phone"
            {...register("phone")}
            className="w-full p-2 border border-gray-300 rounded-md"
            placeholder="Your Phone here"
          />
           {errors.phone && (
            <p className="text-red-600 text-sm mt-1">{errors.phone.message}</p>
          )}
        </div>
        <div className="flex justify-center">
          <button className="btn btn-primary bg-green-300 p-2 rounded-md hover:bg-green-400 cursor-pointer">
            Submit Application
          </button>
        </div>
      </form>
    </div>
  );
}

export default RegisterForm;
