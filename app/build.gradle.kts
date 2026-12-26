plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "id.cuaca.widget"
    compileSdk = 35

    defaultConfig {
        applicationId = "id.cuaca.widget"
        minSdk = 26
        targetSdk = 35
        versionCode = 21
        versionName = "6.0.0"
    }
    // Kunci tetap supaya APK baru bisa menimpa yang lama. File dan sandinya datang dari GitHub Secrets, tidak pernah disimpan di repo.
    val keyFile = System.getenv("KEYSTORE_FILE")?.let { file(it) }?.takeIf { it.exists() }
    signingConfigs {
        if (keyFile != null) create("rilis") {
            storeFile = keyFile
            storePassword = System.getenv("KEYSTORE_PASSWORD")
            keyAlias = "cuaca"
            keyPassword = System.getenv("KEYSTORE_PASSWORD")
        }
    }
    buildTypes {
        release {
            isMinifyEnabled = false
            signingConfig = signingConfigs.getByName(if (keyFile != null) "rilis" else "debug")
        }
    }
    lint { abortOnError = false; checkReleaseBuilds = false }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions { jvmTarget = "17" }
}

dependencies {
    implementation("androidx.core:core-ktx:1.13.1")
    implementation("androidx.webkit:webkit:1.11.0")
}
