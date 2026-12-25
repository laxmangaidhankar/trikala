package com.example.trikala;

import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;

import androidx.appcompat.app.AppCompatActivity;

public class SplashActivity extends AppCompatActivity {

    public static final String PREF_NAME = "TrikalaPrefs";
    public static final String KEY_IS_REGISTERED = "is_user_registered";
    public static final String KEY_IS_LOGGED_IN = "is_logged_in";
    public static final String KEY_USER_NAME = "user_name";
    public static final String KEY_USER_MOBILE = "user_mobile";
    public static final String KEY_USER_EMAIL = "user_email";
    public static final String KEY_USER_PASSWORD = "user_password";
    public static final String KEY_USER_MODE = "user_mode";

    private static final int SPLASH_DELAY_MS = 2500; // 2.5 seconds splash delay

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_splash);

        new Handler(Looper.getMainLooper()).postDelayed(() -> {
            SharedPreferences prefs = getSharedPreferences(PREF_NAME, MODE_PRIVATE);
            boolean isRegistered = prefs.getBoolean(KEY_IS_REGISTERED, false);
            boolean isLoggedIn = prefs.getBoolean(KEY_IS_LOGGED_IN, false);

            Intent intent;
            if (!isRegistered) {
                // New user detected with no account in cache/preferences -> navigate to Registration Page
                intent = new Intent(SplashActivity.this, RegisterActivity.class);
            } else if (!isLoggedIn) {
                // Already registered user -> navigate to Login Page
                intent = new Intent(SplashActivity.this, LoginActivity.class);
            } else {
                // Already logged in -> navigate directly to Home Page
                intent = new Intent(SplashActivity.this, HomeActivity.class);
            }

            startActivity(intent);
            finish();
        }, SPLASH_DELAY_MS);
    }
}
