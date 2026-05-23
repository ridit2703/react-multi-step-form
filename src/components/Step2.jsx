function Step2({
  register,
  errors,
  nextStep,
  prevStep,
  handleSubmit,
}) {
    const onValid=()=>{
        nextStep();

    }

  return (
    <div>

      <h2>Education</h2>

      <input
        placeholder="College"
        {...register("college", {
          required:
            "College name required",
        })}
      />
      <p>{errors.college?.message}</p>

      <input
        placeholder="Degree"
        {...register("degree",{required:"Degree required "})}
      />

      <div className="btn-group">
        <button
          type="button"
          onClick={prevStep}
        >
          Previous
        </button>

        <button
          type="button"
          onClick={handleSubmit(onValid)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Step2;