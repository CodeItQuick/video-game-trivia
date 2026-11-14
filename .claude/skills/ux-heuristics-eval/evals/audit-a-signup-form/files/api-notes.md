# POST /api/signup

- Required fields: name, email, password, dob.
- Optional fields: phone, company.
- On success: 201.
- On failure: 422 with a JSON body such as {"field": "password", "rule": "needs one symbol"}, for the first field that fails.
