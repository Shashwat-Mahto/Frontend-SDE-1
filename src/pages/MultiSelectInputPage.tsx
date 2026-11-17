import { useEffect, useState } from "react";
import MultiSelectInput from "../components/MultiSelectInput/MultiSelectInput.tsx";
import type { OptionType } from "../components/MultiSelectInput/types/MultiSelectType.ts";
import getMethod from "../services/getMethod.ts";

const USERS_ENDPOINT = "http://localhost:5000/api/users";

// Shape of a user as the API sends it.
type ApiUser = {
  id: number;
  name: string;
  email: string;
  role: string;
};

// API "name" -> UI "label".
const serializer = (user: ApiUser): OptionType => ({
  id: user.id,
  label: user.name,
  email: user.email,
  role: user.role,
});

function MultiSelectInputPage() {
  const [options, setOptions] = useState<OptionType[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    getMethod({ url: USERS_ENDPOINT }).then(({ response, error }) => {
      if (error) {
        setError(true);
      } else {
        setOptions(((response as ApiUser[]) ?? []).map(serializer));
      }
      setLoading(false);
    });
  }, []);

  if (loading) return <p>Loading users...</p>;
  if (error) return <p>Couldn't load users. Is the server running?</p>;

  return <MultiSelectInput options={options} />;
}

export default MultiSelectInputPage;
