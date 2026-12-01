package com.bptn.weatherApp.domain;

import java.text.SimpleDateFormat;
import java.util.Date;

import org.springframework.http.HttpStatus;

public class HttpResponse {

	private Date timeStamp;
	private int httpStatusCode; // 200, 201, 400, 500
	private HttpStatus httpStatus;
	private String reason;
	private String message;

	public HttpResponse(int httpStatusCode, HttpStatus httpStatus, String reason, String message) {
		this.timeStamp = new Date();
		this.httpStatusCode = httpStatusCode;
		this.httpStatus = httpStatus;
		this.reason = reason;
		this.message = message;

	}

	public Date getTimeStamp() {
		return timeStamp;
	}

	public int getHttpStatusCode() {
		return httpStatusCode;
	}

	public HttpStatus getHttpStatus() {
		return httpStatus;
	}

	public String getReason() {
		return reason;
	}

	public String getMessage() {
		return message;
	}

	@Override
	public String toString() {

		String timeStamp = new SimpleDateFormat("dd-MM-yyyy hh:mm:ss").format(this.timeStamp);
		return "HttpResponse [timeStamp=" + timeStamp + ", httpStatusCode=" + httpStatusCode + ", httpStatus="
				+ httpStatus + ", reason=" + reason + ", message=" + message + "]";
	}

}
