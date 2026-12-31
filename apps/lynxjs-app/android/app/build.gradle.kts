plugins {
    alias(libs.plugins.android.application)
    alias(libs.plugins.kotlin.android)
}

android {
    namespace = "com.github.ah584d.lynxjs"
    compileSdk = 34

    defaultConfig {
        applicationId = "com.github.ah584d.lynxjs"
        minSdk = 29
        targetSdk = 34
        versionCode = 1
        versionName = "1.0.0"

        testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"
        
        ndk {
            abiFilters += listOf("arm64-v8a", "armeabi-v7a")
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_11
        targetCompatibility = JavaVersion.VERSION_11
    }
    kotlinOptions {
        jvmTarget = "11"
    }

    packaging {
        jniLibs {
            useLegacyPackaging = false
        }
    }

    // check version with
    // ls ~/Library/Android/sdk/ndk
    // ndkVersion = "29.0.14033849" // 👈 put your installed NDK version here
}

dependencies {

    implementation(libs.androidx.core.ktx)
    implementation(libs.androidx.appcompat)
    implementation(libs.material)
    testImplementation(libs.junit)
    androidTestImplementation(libs.androidx.junit)
    androidTestImplementation(libs.androidx.espresso.core)

    // lynx dependencies
    implementation("org.lynxsdk.lynx:lynx:4.3.0")
    implementation("org.lynxsdk.lynx:lynx-jssdk:4.3.0")
    implementation("org.lynxsdk.lynx:lynx-trace:4.3.0")
    implementation("org.lynxsdk.lynx:primjs:4.3.0")

    // integrating image-service
    implementation("org.lynxsdk.lynx:lynx-service-image:4.3.0")

    // image-service dependencies, if not added, images cannot be loaded; if the host APP needs to use other image libraries, you can customize the image-service and remove this dependency
    implementation("com.facebook.fresco:fresco:2.3.0")
    implementation("com.facebook.fresco:animated-gif:2.3.0")
    implementation("com.facebook.fresco:animated-webp:2.3.0")
    implementation("com.facebook.fresco:webpsupport:2.3.0")
    implementation("com.facebook.fresco:animated-base:2.3.0")

    // integrating log-service
    implementation("org.lynxsdk.lynx:lynx-service-log:4.3.0")

    // integrating http-service
    implementation("org.lynxsdk.lynx:lynx-service-http:4.3.0")

    implementation("com.squareup.okhttp3:okhttp:4.9.0")

    // integrating XElement
    implementation("org.lynxsdk.lynx:xelement:4.3.0") {
        // Animax is unused and brings native libraries that are not 16 KB aligned.
        exclude(group = "org.lynxsdk.lynx", module = "xelement-animax")
    }
    implementation("org.lynxsdk.lynx:xelement-input:4.3.0")
}
