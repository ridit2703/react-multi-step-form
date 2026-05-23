import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import Step1 from "./components/Step1";
import Step2 from "./components/Step2";
import Step3 from "./components/Step3";
import Review from "./components/Review";
import Success from "./components/Success";

import "./App.css";

function App() {

  const [step, setStep] = useState(1);
  const [darkMode, setDarkMode] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    
    control,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: JSON.parse(
      localStorage.getItem("formData")
    ) || {
      skills: [{ skill: "" }],
    },
  });

  const formData = watch();

  useEffect(() => {
    localStorage.setItem(
      "formData",
      JSON.stringify(formData)
    );
  }, [formData]);

  const nextStep = () => {
    setStep(step + 1);
  };

  const prevStep = () => {
    setStep(step - 1);
  };

  const onSubmit = (data) => {
    console.log(data);
    localStorage.removeItem("formData");
    
    reset ({
      firstName:"",
      lastName:"",
      email:"",
      password:"",
      college:"",
      degree:"",
      skills:[{skill:""}],


    })
    setSubmitted(true);
  };

  if (submitted) {
    return <Success />;
  }

  return (
    <div className={darkMode ? "dark app" : "app"}>

      <button
        className="dark-btn"
        onClick={() =>
          setDarkMode(!darkMode)
        }
      >
        {darkMode ? "Light" : "Dark"} Mode
      </button>

      <div className="container">

        <h1>Job Registration Form</h1>

        <div className="progress-bar">
          <div
            className="progress"
            style={{
              width: `${(step / 4) * 100}%`,
            }}
          ></div>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
        >

          {step === 1 && (
            <Step1
              register={register}
              errors={errors}
              nextStep={nextStep}
              watch={watch}
              handleSubmit={handleSubmit}
            />
          )}

          {step === 2 && (
            <Step2
              register={register}
              errors={errors}
              nextStep={nextStep}
              prevStep={prevStep}
              handleSubmit={handleSubmit}
            />
          )}

          {step === 3 && (
            <Step3
              control={control}
              register={register}
              prevStep={prevStep}
              nextStep={nextStep}
            />
          )}

          {step === 4 && (
            <Review
              watch={watch}
              prevStep={prevStep}
            />
          )}

          {step === 4 && (
            <button
              className="submit-btn"
              type="submit"
            >
              Submit
            </button>
          )}
        </form>
      </div>
    </div>
  );
}

export default App;