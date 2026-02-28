import { LoginData, RegisterData } from "@/app/(auth)/schema"
import axios from "./axios"
import { API } from "./endpoints"


export const register = async (registerData: RegisterData) => {
  try {
    const response = await axios.post(API.AUTH.REGISTER, registerData)
    return response.data
  } catch (error: unknown) {
    const errormessage = error instanceof Error ? error.message : 'Registration failed';
    throw new Error(errormessage);
  };

}

export const login = async (loginData: LoginData) => {
  try {
    const response = await axios.post(API.AUTH.LOGIN, loginData)
    return response.data
  } catch (error: unknown) {
    const errormessage = error instanceof Error ? error.message : 'Registration failed';
    throw new Error(errormessage);
  }
}



export const whoAmI = async () => {
  try {
    const response = await axios.get(API.AUTH.WHOAMI);
    return response.data;
  } catch (error: unknown) {
    const errormessage = error instanceof Error ? error.message : 'Failed to fetch user data';
    throw new Error(errormessage);
  }
}

export const updateProfile = async (profileData: unknown) => {
  try {
    const response = await axios.put(
      API.AUTH.UPDATEPROFILE,
      profileData,
      {
        headers: {
          'Content-Type': 'multipart/form-data', // for file upload/multer
        }
      }
    );
    return response.data;
  } catch (error: Error | unknown) {
    const errormessage = error instanceof Error ? error.message : 'Update profile failed';
    throw new Error(errormessage);
  }
}

export const requestPasswordReset = async (email: string) => {
  try {
    const response = await axios.post(API.AUTH.REQUEST_PASSWORD_RESET, { email });
    return response.data;
  } catch (error: Error | unknown) {
    const errormessage = error instanceof Error ? error.message : 'Request password reset failed';
    throw new Error(errormessage);
  }
};

export const resetPassword = async (token: string, newPassword: string) => {
  try {
    const response = await axios.post(API.AUTH.RESET_PASSWORD(token), { newPassword: newPassword });
    return response.data;
  } catch (error: Error | unknown) {
    const errormessage = error instanceof Error ? error.message : 'Reset password failed';
    throw new Error(errormessage);
  }
}