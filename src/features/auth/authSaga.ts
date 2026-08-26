import { call, put, takeLatest } from "redux-saga/effects";
import {
  loginRequest,
  loginSuccess,
  loginFailure,
} from "./authSlice";

function* loginWorker(
  action: ReturnType<typeof loginRequest>
): Generator<any, void, any> {
  try {
    const { email, password } = action.payload;

    // Temporary mock authentication.
    // Later this will call our Node.js backend.
    const response = yield call(mockLogin, email, password);

    yield put(loginSuccess(response));
  } catch (error) {
    yield put(
      loginFailure(
        error instanceof Error
          ? error.message
          : "Login failed"
      )
    );
  }
}

function mockLogin(email: string, password: string) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (
        email === "admin@cloudhr.com" &&
        password === "admin123"
      ) {
        resolve({
          user: {
            id: "USR001",
            name: "Yuvraj Sharma",
            email,
            role: "company_admin",
            companyId: "COMP001",
          },
          token: "mock-jwt-token",
        });
      } else {
        reject(
          new Error(
            "Invalid email or password"
          )
        );
      }
    }, 1000);
  });
}

export default function* authSaga() {
  yield takeLatest(loginRequest.type, loginWorker);
}