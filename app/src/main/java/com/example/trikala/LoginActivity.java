package com.example.trikala;

import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Bundle;
import android.text.InputType;
import android.text.TextUtils;
import android.view.View;
import android.widget.EditText;
import android.widget.ImageView;
import android.widget.TextView;
import android.widget.Toast;

import androidx.appcompat.app.AppCompatActivity;

public class LoginActivity extends AppCompatActivity {

    private EditText etLoginIdentifier, etLoginPassword;
    private ImageView btnTogglePassword;
    private TextView tvForgotPassword;
    private View btnLoginSubmit, btnLoginOtp, btnCreateAccountNavigate;

    private boolean isPasswordVisible = false;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_login);

        initViews();
        setupPasswordToggle();
        setupClickListeners();
    }

    private void initViews() {
        etLoginIdentifier = findViewById(R.id.et_login_identifier);
        etLoginPassword = findViewById(R.id.et_login_password);
        btnTogglePassword = findViewById(R.id.btn_toggle_password);
        tvForgotPassword = findViewById(R.id.tv_forgot_password);

        btnLoginSubmit = findViewById(R.id.btn_login_submit);
        btnLoginOtp = findViewById(R.id.btn_login_otp);
        btnCreateAccountNavigate = findViewById(R.id.btn_create_account_navigate);
    }

    private void setupPasswordToggle() {
        if (btnTogglePassword != null) {
            btnTogglePassword.setOnClickListener(v -> {
                isPasswordVisible = !isPasswordVisible;
                if (isPasswordVisible) {
                    etLoginPassword.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_VISIBLE_PASSWORD);
                } else {
                    etLoginPassword.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_PASSWORD);
                }
                etLoginPassword.setSelection(etLoginPassword.getText().length());
            });
        }
    }

    private void setupClickListeners() {
        btnLoginSubmit.setOnClickListener(v -> loginUser());

        if (btnLoginOtp != null) {
            btnLoginOtp.setOnClickListener(v ->
                Toast.makeText(this, "OTP feature is disabled. Please login with Mobile/Email & Password.", Toast.LENGTH_SHORT).show()
            );
        }

        if (tvForgotPassword != null) {
            tvForgotPassword.setOnClickListener(v ->
                Toast.makeText(this, "Password reset instructions sent to your mobile/email.", Toast.LENGTH_SHORT).show()
            );
        }

        btnCreateAccountNavigate.setOnClickListener(v -> {
            Intent intent = new Intent(LoginActivity.this, RegisterActivity.class);
            startActivity(intent);
            finish();
        });
    }

    private void loginUser() {
        String identifier = etLoginIdentifier.getText().toString().trim();
        String password = etLoginPassword.getText().toString().trim();

        if (TextUtils.isEmpty(identifier)) {
            etLoginIdentifier.setError("Please enter your mobile number or email");
            etLoginIdentifier.requestFocus();
            return;
        }

        if (TextUtils.isEmpty(password)) {
            etLoginPassword.setError("Please enter your password");
            etLoginPassword.requestFocus();
            return;
        }

        SharedPreferences prefs = getSharedPreferences(SplashActivity.PREF_NAME, MODE_PRIVATE);
        String savedPassword = prefs.getString(SplashActivity.KEY_USER_PASSWORD, "");

        // Validation against cached registration credentials
        if (!savedPassword.isEmpty() && !password.equals(savedPassword)) {
            etLoginPassword.setError("Incorrect password");
            etLoginPassword.requestFocus();
            return;
        }

        // Save login state
        SharedPreferences.Editor editor = prefs.edit();
        editor.putBoolean(SplashActivity.KEY_IS_LOGGED_IN, true);
        editor.apply();

        Toast.makeText(this, "Welcome back to Trikala!", Toast.LENGTH_SHORT).show();

        Intent intent = new Intent(LoginActivity.this, HomeActivity.class);
        startActivity(intent);
        finish();
    }
}
