function Review({
  watch,
  prevStep,
}) {

  const data = watch();

  return (
    <div>

      <h2>Review</h2>

      <p>
        <strong>Name:</strong>
        {data.firstName}
      </p>

      <p>
        <strong>Email:</strong>
        {data.email}
      </p>

      <p>
        <strong>College:</strong>
        {data.college}
      </p>

      <p>
        <strong>Degree:</strong>
        {data.degree}
      </p>

      <h3>Skills</h3>

      {data.skills?.map(
        (item, index) => (
          <p key={index}>
            {item.skill}
          </p>
        )
      )}

      <button
        type="button"
        onClick={prevStep}
      >
        Previous
      </button>
    </div>
  );
}

export default Review;