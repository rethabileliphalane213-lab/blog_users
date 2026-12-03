import { Navigate } from "react-router-dom";
import { RiseLoader } from "react-spinners";


function ForgotPassword({
    email,
    onEmailChange,
    onclick,
    onClick,
    onChange,
    notification,
    otpRecovery,
    newPassword,
    showInput,
    loading,
    otpLoading
}) {
    let element;

    if (notification.errorMsg) {
        element = (
            <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                {notification.errorMsg}
            </div>
        );
    }
    if (notification.succesMsg) {
        element = (
            <div className="mt-5 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
                {notification.succesMsg}
            </div>
        );
    }

    const divContainer = (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <div className="mb-5">
                <h2 className="text-xl font-semibold text-slate-900">
                    Confirm your OTP
                </h2>

                <p className="mt-1 text-sm leading-6 text-slate-500">
                    Enter the one-time PIN sent to your email address.
                </p>
            </div>

            <label
                htmlFor="pin"
                className="mb-2 block text-sm font-semibold text-slate-700"
            >
                OTP
            </label>

            <input
                type="number"
                id="pin"
                name="pin"
                value={otpRecovery.pin}
                onChange={onChange}
                placeholder="Enter your OTP"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/10"
            />

            {otpLoading ? (
                <div className="mt-4 flex w-full items-center justify-center rounded-xl bg-cyan-50 py-4">
                    <RiseLoader
                        color="#22d3ee"
                        loading={otpLoading}
                        size={8}
                        aria-label="Loading Spinner"
                    />
                </div>
            ) : (
                <button
                    type="button"
                    onClick={onClick}
                    className="mt-4 w-full rounded-xl bg-slate-900 px-4 py-3 font-semibold text-white transition hover:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-slate-900/20"
                >
                    Confirm OTP
                </button>
            )}
        </div>
    );

    const passWordContainer = (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <div className="mb-5">
                <h2 className="text-xl font-semibold text-slate-900">
                    Create a new password
                </h2>

                <p className="mt-1 text-sm leading-6 text-slate-500">
                    Choose a new password for your account.
                </p>
            </div>

            <label
                htmlFor="new-password"
                className="mb-2 block text-sm font-semibold text-slate-700"
            >
                New password
            </label>

            <input
                type="password"
                id="new-password"
                name="newPassword"
                value={otpRecovery.newPassword}
                onChange={onChange}
                placeholder="Enter your new password"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/10"
            />

            <button
                type="button"
                onClick={newPassword}
                className="mt-4 w-full rounded-xl bg-cyan-600 px-4 py-3 font-semibold text-white transition hover:bg-cyan-700 focus:outline-none focus:ring-4 focus:ring-cyan-500/20"
            >
                Reset Password
            </button>
        </div>
    );

    if (notification.succesMsg === "Password Changed") {
        return <Navigate to="/login" replace />;
    }

    return (
        <div className="min-h-screen bg-slate-100 px-4 py-12 sm:px-6 lg:px-8">
            <div className="mx-auto w-full max-w-xl">

                {/* Main recovery card */}
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-8">

                    {/* Header */}
                    <div className="text-center">
                        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-50">
                            <svg
                                className="h-7 w-7 text-cyan-600"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M15 7a2 2 0 012 2v1m0 0a2 2 0 012 2v5a2 2 0 01-2 2H7a2 2 0 01-2-2v-5a2 2 0 012-2v-1a4 4 0 118 0v1m0 0H9"
                                />
                            </svg>
                        </div>

                        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                            Account Recovery
                        </h1>

                        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
                            Recover your account by verifying your email address
                            and creating a new password.
                        </p>
                    </div>

                    {element}

                    {/* Email stage */}
                    <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-6">
                        <div className="mb-5">
                            <div className="mb-3 flex items-center gap-3">
                                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-600 text-sm font-bold text-white">
                                    1
                                </span>

                                <h2 className="text-xl font-semibold text-slate-900">
                                    Verify your email
                                </h2>
                            </div>

                            <p className="text-sm leading-6 text-slate-500">
                                Enter the email address associated with your
                                account. We'll send you a recovery OTP.
                            </p>
                        </div>

                        <label
                            htmlFor="email"
                            className="mb-2 block text-sm font-semibold text-slate-700"
                        >
                            Email address
                        </label>

                        <input
                            type="email"
                            name="email"
                            id="email"
                            value={email}
                            onChange={onEmailChange}
                            required
                            placeholder="you@example.com"
                            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/10"
                        />

                       {loading ? (
    <div className="mt-4 flex w-full items-center justify-center rounded-xl bg-cyan-50 py-4">
        <RiseLoader
            color="#22d3ee"
            loading={loading}
            size={8}
            aria-label="Loading Spinner"
        />
    </div>
) : (
    <button
        type="button"
        className="mt-4 w-full rounded-xl bg-cyan-600 px-4 py-3 font-semibold text-white transition hover:bg-cyan-700 focus:outline-none focus:ring-4 focus:ring-cyan-500/20"
        onClick={onclick}
    >
        Send Recovery OTP
    </button>
)}
                       
                    </div>

                    {/* OTP */}
                    {showInput.otpPin ? divContainer : null}

                    {/* New password */}
                    {showInput.showPassword ? passWordContainer : null}

                    {/* Footer */}
                    <div className="mt-6 text-center">
                        <p className="text-xs leading-5 text-slate-400">
                            For your security, never share your recovery OTP
                            with anyone.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ForgotPassword;