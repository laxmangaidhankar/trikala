package com.example.trikala;

import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Bundle;
import android.text.InputType;
import android.text.TextUtils;
import android.view.View;
import android.widget.EditText;
import android.widget.ImageView;
import android.widget.Toast;

import androidx.appcompat.app.AppCompatActivity;

public class RegisterActivity extends AppCompatActivity {

    private EditText etFullName, etMobileNumber, etEmailAddress, etPassword;
    private ImageView btnTogglePassword;
    private View cardModeDriver, cardModePedestrian, cardModeBoth;
    private View btnCreateAccount, btnLogin;

    private boolean isPasswordVisible = false;
    private String selectedUserMode = "BOTH"; // Default selected mode in visual design

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_register);

        initViews();
        setupModeSelectors();
        setupPasswordToggle();
        setupClickListeners();
    }

    private void initViews() {
        etFullName = findViewById(R.id.et_full_name);
        etMobileNumber = findViewById(R.id.et_mobile_number);
        etEmailAddress = findViewById(R.id.et_email_address);
        etPassword = findViewById(R.id.et_password);
        btnTogglePassword = findViewById(R.id.btn_toggle_password);

        cardModeDriver = findViewById(R.id.card_mode_driver);
        cardModePedestrian = findViewById(R.id.card_mode_pedestrian);
        cardModeBoth = findViewById(R.id.card_mode_both);

        btnCreateAccount = findViewById(R.id.btn_create_account);
        btnLogin = findViewById(R.id.btn_login);
    }

    private void setupModeSelectors() {
        cardModeDriver.setOnClickListener(v -> selectUserMode("DRIVER"));
        cardModePedestrian.setOnClickListener(v -> selectUserMode("PEDESTRIAN"));
        cardModeBoth.setOnClickListener(v -> selectUserMode("BOTH"));
    }

    private void selectUserMode(String mode) {
        selectedUserMode = mode;
        cardModeDriver.setBackgroundResource("DRIVER".equals(mode) ? R.drawable.bg_mode_card_selected : R.drawable.bg_mode_card_unselected);
        cardModePedestrian.setBackgroundResource("PEDESTRIAN".equals(mode) ? R.drawable.bg_mode_card_selected : R.drawable.bg_mode_card_unselected);
        cardModeBoth.setBackgroundResource("BOTH".equals(mode) ? R.drawable.bg_mode_card_selected : R.drawable.bg_mode_card_unselected);
    }

    private void setupPasswordToggle() {
        if (btnTogglePassword != null) {
            btnTogglePassword.setOnClickListener(v -> {
                isPasswordVisible = !isPasswordVisible;
                if (isPasswordVisible) {
                    etPassword.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_VISIBLE_PASSWORD);
                } else {
                    etPassword.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_PASSWORD);
                }
                etPassword.setSelection(etPassword.getText().length());
            });
        }
    }

    private void setupClickListeners() {
        btnCreateAccount.setOnClickListener(v -> registerUser());

        btnLogin.setOnClickListener(v -> {
            Intent intent = new Intent(RegisterActivity.this, LoginActivity.class);
            startActivity(intent);
            finish();
        });
    }

    private void registerUser() {
        String fullName = etFullName.getText().toString().trim();
        String mobileNumber = etMobileNumber.getText().toString().trim();
        String emailAddress = etEmailAddress.getText().toString().trim();
        String password = etPassword.getText().toString().trim();

        if (TextUtils.isEmpty(fullName)) {
            etFullName.setError("Please enter your full name");
            etFullName.requestFocus();
            return;
        }

        if (TextUtils.isEmpty(mobileNumber) && TextUtils.isEmpty(emailAddress)) {
            Toast.makeText(this, "Please enter your mobile number or email address", Toast.LENGTH_SHORT).show();
            return;
        }

        if (TextUtils.isEmpty(password) || password.length() < 6) {
            etPassword.setError("Password must be at least 6 characters");
            etPassword.requestFocus();
            return;
        }

        // Save User Registration State in SharedPreferences / Cache
        SharedPreferences prefs = getSharedPreferences(SplashActivity.PREF_NAME, MODE_PRIVATE);
        SharedPreferences.Editor editor = prefs.edit();

        editor.putBoolean(SplashActivity.KEY_IS_REGISTERED, true);
        editor.putBoolean(SplashActivity.KEY_IS_LOGGED_IN, true);
        editor.putString(SplashActivity.KEY_USER_NAME, fullName);
        editor.putString(SplashActivity.KEY_USER_MOBILE, mobileNumber);
        editor.putString(SplashActivity.KEY_USER_EMAIL, emailAddress);
        editor.putString(SplashActivity.KEY_USER_PASSWORD, password);
        editor.putString(SplashActivity.KEY_USER_MODE, selectedUserMode);
        editor.apply();

        Toast.makeText(this, "Registration successful! Welcome to Trikala.", Toast.LENGTH_SHORT).show();

        // Navigate to Home Activity
        Intent intent = new Intent(RegisterActivity.this, HomeActivity.class);
        startActivity(intent);
        finish();
    }
}
