"use server";

/**
 * Calls the ML model API at https://job-role-suggestion-4.onrender.com
 * and returns the predicted job role as a string.
 *
 * The API expects a POST request to /predict with a JSON body containing
 * the feature names exactly as used in the training dataset.
 */
export async function predictCareer(formValues) {
  // Map from our camelCase form keys → original dataset column names
  const payload = {
    "Logical quotient rating": formValues.logical_quotient_rating,
    hackathons: formValues.hackathons,
    "coding skills rating": formValues.coding_skills_rating,
    "public speaking points": formValues.public_speaking_points,
    "self-learning capability?": formValues.self_learning_capability,
    "Extra-courses did": formValues.extra_courses_did,
    certifications: formValues.certifications,
    workshops: formValues.workshops,
    "reading and writing skills": formValues.reading_and_writing_skills,
    "memory capability score": formValues.memory_capability_score,
    "Interested subjects": formValues.interested_subjects,
    "interested career area ": formValues.interested_career_area, // trailing space matches dataset
    "Type of company want to settle in?": formValues.type_of_company,
    "Taken inputs from seniors or elders": formValues.taken_inputs_from_seniors,
    "Interested Type of Books": formValues.interested_type_of_books,
    "Management or Technical": formValues.management_or_technical,
    "hard/smart worker": formValues.hard_smart_worker,
    "worked in teams ever?": formValues.worked_in_teams,
    Introvert: formValues.introvert,
  };

  const response = await fetch(
    "https://job-role-suggestion-4.onrender.com/predict",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    }
  );

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(
      `API request failed: ${response.status} ${response.statusText} – ${errorText}`
    );
  }

  const data = await response.json();

  // The API should return { "Suggested Job Role": "..." } or similar.
  // Adjust the key below if your Flask/FastAPI endpoint returns a different key.
  const role =
    data["Suggested Job Role"] ||
    data["suggested_job_role"] ||
    data["prediction"] ||
    data["result"] ||
    data["role"] ||
    Object.values(data)[0]; // fallback: first value in response

  if (!role) {
    throw new Error("No prediction returned from the API.");
  }

  return String(role);
}
